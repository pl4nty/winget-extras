// The .NET 3.5 bundle carries no usable version of its own: productVersion and
// displayVersion both report burn's, not the runtime's. The Update Catalog
// lists each servicing release by KB, and its download dialog resolves to a
// permanent content-addressed URL, so take both from there. go.microsoft.com's
// fwlink is not used: it redirects, and it lags the catalog by a release.
export default defineShard({
	strategy: async () => {
		const catalog = 'https://www.catalog.update.microsoft.com/Search.aspx?q=';
		const dialogUrl = 'https://www.catalog.update.microsoft.com/DownloadDialog.aspx';
		const title = /\.NET Framework 3\.5 Security Update \(KB(\d+)\)/i;
		// The catalog regularly exceeds ky's default ten-second timeout in CI.
		const request = { timeout: 60_000, retry: 3 };

		const search = async (query: string) => {
			const response = await Anthelion.ky(catalog + encodeURIComponent(query), request).text();
			const rows = Array.from(
				response.matchAll(/<tr[^>]*id="[^"]*_R\d+"[\s\S]*?<\/tr>/gi),
				([row]) => row,
			);
			return rows
				.filter((row) => title.test(row))
				.map((row) => {
					const {
						groups: [kb],
					} = Anthelion.match(row, title, 'No KB number in the catalog entry');
					const {
						groups: [id],
					} = Anthelion.match(
						row,
						/id="([0-9a-f-]{36})"/i,
						'No update identifier in the catalog entry',
					);
					return { kb, id };
				})
				.sort((a, b) => Number(b.kb) - Number(a.kb));
		};
		const [latest] = await search('.NET Framework 3.5');
		if (!latest) {
			throw new Error('No .NET Framework 3.5 servicing release in the catalog');
		}

		const download = async (id: string) => {
			const dialog = await Anthelion.ky
				.post(dialogUrl, {
					...request,
					body: new URLSearchParams({
						updateIDs: JSON.stringify([{ size: 0, languages: '', uidInfo: id, updateID: id }]),
					}),
				})
				.text();
			return dialog.match(/'(https:\/\/[^']+\.exe)'/i)?.[1];
		};

		let url = await download(latest.id);
		// A KB can have multiple catalog IDs. The broad search may only list a retired one.
		if (!url) {
			for (const entry of await search(`KB${latest.kb}`)) {
				if (entry.kb !== latest.kb || entry.id === latest.id) continue;
				url = await download(entry.id);
				if (url) break;
			}
		}
		if (!url) throw new Error(`No download URL in the catalog for KB${latest.kb}`);

		return { version: `3.5.${latest.kb}`, data: url };
	},
	urls: ({ data }) => [data],
});
