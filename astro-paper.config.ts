import { defineAstroPaperConfig } from './src/types/config';

export default defineAstroPaperConfig({
	site: {
		url: 'https://bamboocraft.vn/',
		title: 'BAMBOO CRAFT',
		description:
			'Giỏ tre thủ công cao cấp. Thân thiện môi trường – Tinh tế & bền đẹp.',
		author: 'BAMBOO CRAFT',
		profile: 'https://bamboocraft.vn',
		ogImage: 'logo.png',
		lang: 'vi',
		timezone: 'Asia/Ho_Chi_Minh',
		dir: 'ltr',
	},
	posts: {
		perPage: 6,
		perIndex: 4,
		// 15 minutes = 15 * 60 * 1000 milliseconds = 900000 milliseconds
		scheduledPostMargin: 900_000,
	},
	features: {
		lightAndDarkMode: false,
		dynamicOgImage: false,
		showArchives: false,
		showBackButton: true,
		editPost: {
			enabled: false,
		},
		search: false,
	},
	socials: [{ name: 'mail', url: 'mailto:isd.vn.ltd@gmail.com' }],
	shareLinks: [
		{ name: 'facebook', url: 'https://www.facebook.com/sharer.php?u=' },
		{ name: 'mail', url: 'mailto:?subject=Xem%20trang%20nay&body=' },
	],
});
