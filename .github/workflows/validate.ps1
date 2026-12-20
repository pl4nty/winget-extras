param(
    [Parameter(Mandatory)][string]$ManifestPath,
    [Parameter(Mandatory)][string]$Arch,
    [string]$Scope,
    [string]$InstallerType
)

function New-Screenshot([string]$Path) {
    Add-Type -AssemblyName System.Windows.Forms, System.Drawing
    $screen = [System.Windows.Forms.Screen]::PrimaryScreen.Bounds
    $bmp = [System.Drawing.Bitmap]::new($screen.Width, $screen.Height)
    $gfx = [System.Drawing.Graphics]::FromImage($bmp)
    $gfx.CopyFromScreen($screen.Location, [System.Drawing.Point]::Empty, $screen.Size)
    $bmp.Save($Path); $gfx.Dispose(); $bmp.Dispose()
}

# arm64 runners can sit on the Windows OOBE (privacy settings) screen, which covers the
# desktop and blocks an install from completing. Mark privacy consent complete and close
# the OOBE host so it doesn't reappear.
function Close-OobeScreen {
    Set-ItemProperty 'HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\OOBE' -Name PrivacyConsentStatus -Value 1 -Type DWord -Force -ErrorAction SilentlyContinue
    Stop-Process -Name WWAHost, FirstLogonAnim -Force -ErrorAction SilentlyContinue
}

# The shell auto-opens the Start menu after OOBE, and it covers the middle of the screen -
# exactly where an installer waiting on a dialog puts its window.
function Close-StartMenu {
    Stop-Process -Name StartMenuExperienceHost -Force -ErrorAction SilentlyContinue
    Start-Sleep 1
}

$artifacts = "$env:RUNNER_TEMP\artifacts"
New-Item $artifacts -ItemType Directory -Force | Out-Null

# Disable Defender SmartScreen and MOTW
New-Item -Path 'HKLM:\SOFTWARE\Policies\Microsoft\Windows\System' -Force | Out-Null
Set-ItemProperty -Path 'HKLM:\SOFTWARE\Policies\Microsoft\Windows\System' -Name 'EnableSmartScreen' -Type DWord -Value 0
Set-ItemProperty -Path 'HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\Explorer' -Name 'SmartScreenEnabled' -Type String -Value 'Off' -ErrorAction SilentlyContinue
New-Item -Path "HKCU:\Software\Microsoft\Windows\CurrentVersion\Policies\Attachments" -Force | Out-Null
Set-ItemProperty -Path "HKCU:\Software\Microsoft\Windows\CurrentVersion\Policies\Attachments" -Name "SaveZoneInformation" -Value 1
# winget can fail to remove MOTW (0x80070003 on arm64 runners), so don't prompt before launching Internet zone files
New-Item -Path 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Internet Settings\Zones\3' -Force | Out-Null
Set-ItemProperty -Path 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Internet Settings\Zones\3' -Name '1806' -Type DWord -Value 0

$manifest = yq -o=json $ManifestPath | ConvertFrom-Json

$selectedInstaller = $manifest.Installers | Where-Object {
    $matchesArch = $_.Architecture -eq $Arch
    $effectiveScope = $_.Scope ?? $manifest.Scope
    $matchesScope = ($Scope -and $effectiveScope -eq $Scope) -or (-not $Scope -and -not $effectiveScope)
    $effectiveInstallerType = $_.InstallerType ?? $manifest.InstallerType
    $matchesInstallerType = ($InstallerType -and $effectiveInstallerType -eq $InstallerType) -or (-not $InstallerType -and -not $effectiveInstallerType)
    $minimumOSVersion = $_.MinimumOSVersion ?? $manifest.MinimumOSVersion
    $matchesOS = -not $minimumOSVersion -or [version]$minimumOSVersion -le [Environment]::OSVersion.Version
    $matchesArch -and $matchesScope -and $matchesInstallerType -and $matchesOS
} | Select-Object -First 1
if (-not $selectedInstaller) {
    Write-Host "Skipping: no installer applies to Windows $([Environment]::OSVersion.Version)"
    return
}
$installModes = @($selectedInstaller.InstallModes ?? $manifest.InstallModes)
$expectTimeout = $installModes.Count -eq 1 -and $installModes[0] -eq 'interactive'

$installLocation = if ($selectedInstaller.InstallLocationRequired ?? $manifest.InstallLocationRequired) {
    Join-Path $env:RUNNER_TEMP $manifest.PackageIdentifier
}

$expectSystemNotSupported = @($selectedInstaller.ExpectedReturnCodes) + @($manifest.ExpectedReturnCodes) |
    Where-Object { $_.ReturnResponse -eq 'systemNotSupported' }

$nameParts = @($manifest.PackageIdentifier, $Arch)
if ($Scope) { $nameParts += $Scope }
if ($InstallerType) { $nameParts += $InstallerType }
$artifactName = $nameParts -join '-'
"artifact_name=$artifactName" >> $env:GITHUB_OUTPUT

# Install latest WinGet version for fonts support
$wingetDirectory = Join-Path $env:RUNNER_TEMP 'winget'
New-Item $wingetDirectory -ItemType Directory -Force | Out-Null
gh release download --repo microsoft/winget-cli `
    --pattern 'Microsoft.DesktopAppInstaller_8wekyb3d8bbwe.msixbundle' `
    --pattern 'DesktopAppInstaller_Dependencies.zip' `
    --dir $wingetDirectory

Expand-Archive "$wingetDirectory\DesktopAppInstaller_Dependencies.zip" "$wingetDirectory\dependencies"
$dependencies = (Get-ChildItem "$wingetDirectory\dependencies\$env:RUNNER_ARCH" -File).FullName
Add-AppxPackage "$wingetDirectory\Microsoft.DesktopAppInstaller_8wekyb3d8bbwe.msixbundle" -DependencyPath $dependencies -ForceApplicationShutdown -ForceUpdateFromAnyVersion -ErrorAction Stop
Write-Host "Installed latest WinGet: $(winget --version)"

$wingetSettings = @{
    '$schema'            = 'https://aka.ms/winget-settings.schema.json'
    experimentalFeatures = @{
        fonts = $true
    }
    installBehavior      = @{
        preferences = @{
            architectures = @($Arch)
        }
    }
}
if ($Scope) { $wingetSettings.installBehavior.preferences.scope = $Scope }
if ($InstallerType) { $wingetSettings.installBehavior.preferences.installerTypes = @($InstallerType) }
$wingetSettings | ConvertTo-Json -Depth 100 | Set-Content -Path "$env:LOCALAPPDATA\Packages\Microsoft.DesktopAppInstaller_8wekyb3d8bbwe\LocalState\settings.json" -Encoding UTF8
winget settings --enable LocalManifestFiles
winget settings --enable LocalArchiveMalwareScanOverride

# The runner image can preinstall a newer build of the same MSI family (IIS Express ships with Visual Studio)
$msi = New-Object -ComObject WindowsInstaller.Installer
@($selectedInstaller.AppsAndFeaturesEntries ?? $manifest.AppsAndFeaturesEntries).UpgradeCode | Where-Object { $_ } | Sort-Object -Unique | ForEach-Object {
    foreach ($productCode in $msi.RelatedProducts($_)) {
        Write-Host "Uninstalling preinstalled $productCode (UpgradeCode $_)"
        Start-Process msiexec -ArgumentList '/x', $productCode, '/qn', '/norestart' -Wait
    }
}

$programFilesBefore = Get-ChildItem $env:ProgramFiles -Directory | Select-Object -ExpandProperty FullName
$programFilesx86Before = Get-ChildItem ${env:ProgramFiles(x86)} -Directory | Select-Object -ExpandProperty FullName
$analyzerArgs = @(
    # "--verbose",
    "--all", "--hives", "CurrentUser, LocalMachine",
    "--skip-directories", "$env:LOCALAPPDATA\AzureFunctionsTools",
    "--directories", "$env:USERPROFILE\AppData"
)

$wingetArgs = @(
    "install", "--verbose",
    "--manifest", (Split-Path $ManifestPath),
    "--log", "$artifacts\$artifactName-installer.log",
    "--ignore-local-archive-malware-scan",
    "--accept-package-agreements", "--accept-source-agreements"
)
if ($installLocation) { $wingetArgs += '--location', $installLocation }
if ($expectTimeout -and ($selectedInstaller.Dependencies ?? $manifest.Dependencies)) {
    # --interactive also applies to dependencies, so install them silently first
    $dependencyArgs = $wingetArgs + '--dependencies-only', '--silent'
    $wingetArgs += '--skip-dependencies'
}
$wingetArgs += if ($expectTimeout) { '--interactive' } else { '--silent' }

if (-not (Test-Path asa.sqlite)) {
    Write-Host "asa collect --runid baseline $analyzerArgs"
    asa collect --runid baseline $analyzerArgs
}
Close-OobeScreen
function Use-ExtrasSource {
    # Resolve dependencies that only exist in our source
    winget source add --name winget-extras --type Microsoft.PreIndexed.Package --arg https://winget.tplant.com.au/cache --accept-source-agreements
    winget source remove --name winget
}
function Install-Dependencies {
    $process = Start-Process winget -ArgumentList $dependencyArgs -PassThru -NoNewWindow
    if ($process.WaitForExit(5 * 60 * 1000)) { return $process.ExitCode }
    # Interactive-only dependencies never finish a silent install
    taskkill /T /F /PID $process.Id | Out-Null
    Write-Host 'Dependency install timed out, continuing without it'
    0
}
if ($dependencyArgs) {
    $exitCode = Install-Dependencies
    if ($exitCode) {
        Use-ExtrasSource
        $exitCode = Install-Dependencies
    }
    if ($exitCode) { throw "Dependency install failed with exit code $exitCode" }
}
$installer = Start-Process winget -ArgumentList $wingetArgs -PassThru -NoNewWindow
# 2GB+ zips like Cinebench need longer than 2 mins to extract
$success = $installer.WaitForExit(5 * 60 * 1000)
if ($success -and $installer.ExitCode -eq "-1978334972") {
    # Dependency not found, so try resolving it from our source
    Use-ExtrasSource
    $installer = Start-Process winget -ArgumentList $wingetArgs -PassThru -NoNewWindow
    $success = $installer.WaitForExit(5 * 60 * 1000)
}
$log = Get-ChildItem "$env:LOCALAPPDATA\Packages\Microsoft.DesktopAppInstaller_8wekyb3d8bbwe\LocalState\DiagOutputDir\" | Sort-Object LastWriteTime -Descending | Select-Object -First 1
Copy-Item $log "$artifacts\$artifactName-winget.log"
if (-not $success) {
    Close-StartMenu
    New-Screenshot "$artifacts\$artifactName.png"
    Stop-Process -Id $installer.Id
    if ($expectTimeout) {
        Write-Host 'Install timed out as expected for an interactive-only installer'
        return
    }
    throw 'Install timed out'
}
if ($expectTimeout) {
    throw "Interactive-only install exited with code $($installer.ExitCode) instead of timing out"
}
if ($installer.ExitCode -ne 0) {
    # APPINSTALLER_CLI_ERROR_NO_APPLICABLE_INSTALLER, as winget filters out installers whose
    # UnsupportedOSArchitectures lists the runner's OS, e.g. an x86-only installer on x64
    if ($installer.ExitCode -eq -1978335216 -and @($selectedInstaller.UnsupportedOSArchitectures ?? $manifest.UnsupportedOSArchitectures) -contains $env:RUNNER_ARCH.ToLower()) {
        Write-Host "No applicable installer, as the manifest marks $($env:RUNNER_ARCH.ToLower()) unsupported"
        return
    }
    # APPINSTALLER_CLI_ERROR_INSTALL_SYSTEM_NOT_SUPPORTED
    if ($expectSystemNotSupported -and $installer.ExitCode -eq -1978334957) {
        Write-Host 'Install reported the system is not supported, as the manifest declares'
        return
    }
    throw "Install failed with exit code $($installer.ExitCode)"
}

if ($installLocation -and -not (Get-ChildItem $installLocation -Recurse -File -ErrorAction SilentlyContinue)) {
    throw "Install succeeded but left no files in $installLocation"
}

$programFilesAdded = Get-ChildItem $env:ProgramFiles -Directory | Select-Object -ExpandProperty FullName | Where-Object { $_ -notin $programFilesBefore }
$programFilesx86Added = Get-ChildItem ${env:ProgramFiles(x86)} -Directory | Select-Object -ExpandProperty FullName | Where-Object { $_ -notin $programFilesx86Before }
$analyzerArgs[-1] = @($analyzerArgs[-1]) + $programFilesAdded + $programFilesx86Added + ($installLocation ?? @()) -join ","
Write-Host "asa collect --overwrite --runid installed $analyzerArgs"
asa collect --overwrite --runid installed $analyzerArgs
asa export-collect --firstrunid baseline --secondrunid installed --outputsarif --filename "$PSScriptRoot\analyses.json"
Move-Item baseline_vs_installed_summary.sarif "$artifacts\$artifactName-asa.sarif" -Force

# TODO validate multiple NestedInstallerFiles
$appPath = $null
if (($selectedInstaller.NestedInstallerType ?? $manifest.NestedInstallerType) -eq 'portable') {
    $appPath = Split-Path ($selectedInstaller.NestedInstallerFiles ?? $manifest.NestedInstallerFiles)[0].RelativeFilePath -Leaf
}
elseif ($InstallerType -eq 'portable') {
    $appPath = (@($selectedInstaller.Commands) + @($manifest.Commands)) | Where-Object { $_ } | Select-Object -First 1
}
elseif ($InstallerType -eq 'msix') {
    $manifest = Get-AppxPackage | Where-Object PackageFamilyName -EQ $selectedInstaller.PackageFamilyName | Get-AppxPackageManifest
    $appPath = "shell:AppsFolder\$($selectedInstaller.PackageFamilyName)!$($manifest.Package.Applications.Application.Id)"
}
else {
    $appPath = @(
        "$env:PUBLIC\Desktop",
        "$env:USERPROFILE\Desktop",
        "$env:ProgramData\Microsoft\Windows\Start Menu\Programs",
        "$env:APPDATA\Microsoft\Windows\Start Menu\Programs"
    ) | Get-ChildItem -Recurse -Exclude "Uninstall*" | Sort-Object LastWriteTime -Descending | Select-Object -First 1 -ExpandProperty FullName
}

if ($appPath) {
    if ($InstallerType -ne "msix") {
        Get-ChildItem "$env:LOCALAPPDATA\Microsoft\WinGet\Packages" -Recurse -File -ErrorAction SilentlyContinue | Unblock-File
        Unblock-File $appPath -ErrorAction SilentlyContinue
    }

    $env:PATH = "$([Environment]::GetEnvironmentVariable('PATH', 'Machine'));$([Environment]::GetEnvironmentVariable('PATH', 'User'))"

    # In case OOBE came back while the installer ran.
    Close-OobeScreen

    Write-Host "Starting $appPath"
    # ShellExecute doesn't return while the shell holds a dialog open - an advertised shortcut
    # whose installer source is gone gets Windows Installer's repair prompt - and a thread
    # stuck in it keeps pwsh alive after the script ends. A child process can be killed.
    # https://github.com/PowerShell/PowerShell/issues/10996
    $launch = Start-Job { try { (Start-Process $using:appPath -PassThru).Id } catch {} }
    $processId = if (Wait-Job $launch -Timeout 60) { Receive-Job $launch }
    Remove-Job $launch -Force
    $app = if ($processId) { Get-Process -Id $processId -ErrorAction SilentlyContinue }
    if (-not $app) { Write-Host 'App did not start within 60s' }

    Start-Sleep 10

    # Hide the runner's debug console via "show desktop", then restore just the app window
    # so only it shows in the screenshot.
    Add-Type 'using System;using System.Runtime.InteropServices;public static class Win{[DllImport("user32.dll")]public static extern bool ShowWindow(IntPtr h,int c);}' -ErrorAction SilentlyContinue
    Close-StartMenu
    (New-Object -ComObject Shell.Application).MinimizeAll()
    if ($app) { $app.Refresh(); [Win]::ShowWindow($app.MainWindowHandle, 9) | Out-Null }
    Start-Sleep 1

    New-Screenshot "$artifacts\$artifactName.png"
    if ($app) {
        if ($app.HasExited) {
            Write-Host "App exited with code $($app.ExitCode) after $($app.ExitTime - $app.StartTime)"
        }
        else {
            Stop-Process -Id $app.Id -ErrorAction SilentlyContinue
        }
    }
}
