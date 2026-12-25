# WinGet Extras

A WinGet source for extra packages, especially ones that can't be added to [microsoft/winget-pkgs](https://github.com/microsoft/winget-pkgs). They might:

- [Use interactive-only installers](https://github.com/microsoft/winget-pkgs/issues?q=label%3AInteractive-Only-Installer)
- [Need third-party download links](https://github.com/microsoft/winget-pkgs/issues?q=label%3AInteractive-Only-Download)
- [Trigger false-positive malware detections](https://github.com/microsoft/winget-pkgs/issues?q=label%3ABinary-Validation-Error)
- [Require specific hardware to test](https://github.com/microsoft/winget-pkgs/issues?q=label%3A%22Hardware%22)
- [Be fonts](https://github.com/microsoft/winget-pkgs/issues?q=font%20sort%3Aupdated-desc)
- Or otherwise be easier to add here, than upstream

Packages are updated and tested automatically. If you find a problem or want to add an app, [open an issue](https://github.com/pl4nty/winget-extras/issues/new/choose).

This repo was inspired by [ScoopInstaller/Extras](https://github.com/ScoopInstaller/Extras). Want to host your own custom source? Check out [pl4nty/winget-pkgs-selfhost](https://github.com/pl4nty/winget-pkgs-selfhost).

## Quickstart

With admin privileges, run:

```sh
winget source add --name winget-extras --type Microsoft.PreIndexed.Package --arg https://winget.tplant.com.au/cache
```

Extra packages will be available with commands like `winget search` or `winget install`.

If `winget update` throws `Failed to update source: winget-extras`, download and install https://winget.tplant.com.au/cache/source2.msix to force-refresh the cache.

## Enterprise deployment

The source can be deployed to managed devices via the [`EnableAdditionalSources`](https://learn.microsoft.com/en-us/windows/client-management/mdm/policy-csp-desktopappinstaller#enableadditionalsources) policy.

### Intune

In the Settings Catalog, enable **Administrative Templates > Windows Components > Desktop App Installer > Enable App Installer Additional Sources** and set the value to:

<!-- prettier-ignore -->
```json
{"Arg":"https://winget.tplant.com.au/cache","Data":"tplant.Winget.Source_ggk937h18f62r","Explicit":false,"Identifier":"tplant.Winget.Source_ggk937h18f62r","Name":"winget-extras","TrustLevel":["Trusted"],"Type":"Microsoft.PreIndexed.Package"}
```

### Group Policy

Enable **Computer Configuration > Administrative Templates > Windows Components > Desktop App Installer > Enable App Installer Additional Sources** and set the same value as above.

## Adding packages

To add a package, please [create a package request issue](https://github.com/pl4nty/winget-extras/issues/new?template=package_request.yml). A bot will attempt to add the package automatically.

If you want to author or update a package manually, we recommend the Anthelion fork of Komac. Run `winget install Infralateral.komac -s winget-extras` or download a binary for your platform from [Infralateral/komac releases](https://github.com/Infralateral/komac/releases/latest), then set these environment variables:

| Variable           | Value                                                        |
| ------------------ | ------------------------------------------------------------ |
| `GITHUB_TOKEN`     | A classic personal access token with the `public_repo` scope |
| `KOMAC_REPOSITORY` | `pl4nty/winget-extras`                                       |

```sh
# add a new package
komac new Publisher.Package

# update an existing package to a new version
komac update Publisher.Package --version 1.2.3 --urls https://example.com/setup-1.2.3.exe
```

### Automated updates

Add a shard at `shards/<PackageIdentifier>.ts` describing how to detect new versions, and they'll be added automatically. Font shards append `.Font` to the identifier, like `shards/<PackageIdentifier>.Font.ts`. See Anthelion's [CONTRIBUTING.md](https://github.com/UnownPlain/anthelion/blob/main/CONTRIBUTING.md) for the shard format, strategies for common sources, and how to test a shard locally with `bun test:shard <PackageIdentifier> --dry-run`.

For related packages, export a map of package IDs to `defineShard` definitions from `shards/<Prefix>.Group.ts`. Keep the `.Font` suffix on font keys. Use Anthelion globals such as `Anthelion.ky` and `Anthelion.match` in callbacks. Run `bun test:shard IBM.Plex.Group --dry-run` for a whole group or `bun test:shard IBM.Plex.Mono --dry-run` for one member.

### Validation

Packages are validated automatically using [GitHub Actions](https://github.com/pl4nty/winget-extras/blob/main/.github/workflows/validate.yml), or manually using `SandboxTest` from `winget-pkgs`. There are some limitations:

- Interactive installation is only tested if silent installation fails.
- The `arm` architecture (32-bit ARM) is not tested.
- If the package requires specific hardware, like NVIDIA graphics cards, the submitter should validate manually using a [local install](https://learn.microsoft.com/en-us/windows/package-manager/winget/install#local-install).

Try validation yourself with these commands.

```sh
git clone https://github.com/microsoft/winget-pkgs
cd winget-pkgs\Tools
.\SandboxTest.ps1 -Manifest ..\..\winget-extras\manifests\m\Microsoft\AzIPLogViewer\1.0\
```
