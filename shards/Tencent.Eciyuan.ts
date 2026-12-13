import { match } from 'anthelion/helpers';
import ky from 'ky';

const encoder = new TextEncoder();

const field = (tag: number, bytes: number[]) => [(tag << 3) | 2, bytes.length, ...bytes];
const text = (tag: number, value: string) => field(tag, [...encoder.encode(value)]);
const entry = (key: string, value: string) => field(5, [...text(1, key), ...text(2, value)]);

// eciyuan.qq.com renders its download button from this protobuf endpoint, described by
// https://upage.imtt.qq.com/m_imtt/gamebuddy/proto/ecy914.proto. The page sends an
// anonymous AuthInfo carrying a random user_id (business_id 3) and client_source 1.
// DownloadInfo.version is only the three-part release (0.1.20), so the four-part
// build comes from the installer filename instead.
export default defineShard({
	strategy: async () => {
		const authInfo = field(1, [...text(1, crypto.randomUUID()), 13 << 3, 3]);
		const request = [
			...text(2, '/trpc.gb.e_web_proxy.EWebProxy/GetSiteInfo'),
			...field(3, [8, 3]),
			...entry('auth_info', btoa(String.fromCharCode(...authInfo))),
			...entry('client_source', '1'),
		];

		const reply = await ky
			.post('https://eciyuan.qq.com/client', {
				body: new Uint8Array(request),
				headers: { 'Content-Type': 'application/x-protobuf' },
			})
			.text();

		const {
			groups: [url, version],
		} = match(reply, /(https:\/\/[\w./-]+\/eciyuan-installer-(\d+(?:\.\d+)+)_\d+\.exe)/);

		return { version: version!, data: url! };
	},
	urls: ({ data }) => [data],
});
