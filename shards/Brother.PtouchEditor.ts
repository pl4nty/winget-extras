import { match } from 'anthelion/helpers';
import ky from 'ky';

// Brother's download list often takes over 20s to render on a cold cache, past the 10s default timeout.
export default defineShard({
	strategy: async () => {
		const page = await ky(
			'https://support.brother.com/g/b/downloadlist.aspx?c=us&lang=en&prod=p750weus&os=10069',
			{ timeout: 60_000 },
		).text();
		return { version: match(page, /P-touch Editor6\.x[\s\S]*?\((\d+\.\d+\.\d+)\)/).groups[0] };
	},
	urls: ['https://download.brother.com/pub/com/p-touch/editor6/pew{version|.|_}.exe'],
});
