import { defineAstroPaperConfig } from './src/types/config';

export default defineAstroPaperConfig({
	site: {
		url: 'https://cham-eby.pages.dev/',
		title: 'Chạm | A Touch to Remember',
		description:
			'Chạm Atelier - Từ thiết kế sáng tạo, in ấn cao cấp đến hệ sinh thái sản phẩm thủ công mang tinh thần Việt đương đại.',
		author: 'Chạm Atelier',
		profile: 'https://cham-eby.pages.dev',
		ogImage: 'og.webp',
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
	socials: [
		{ name: 'mail', url: 'mailto:chamatelierforwork@gmail.com' },
		{ name: 'facebook', url: 'https://www.facebook.com/chamatelier' },
		{ name: 'instagram', url: 'https://www.instagram.com/cham.atelier123/' },
	],
	shareLinks: [
		{ name: 'facebook', url: 'https://www.facebook.com/sharer.php?u=' },
		{ name: 'mail', url: 'mailto:?subject=Xem%20trang%20nay&body=' },
	],
});
