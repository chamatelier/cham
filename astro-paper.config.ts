import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
	site: {
		url: "https://isdvietnam.vn/",
		title: "ISD VIETNAM",
		description:
			"Chuyên gia tư vấn, đào tạo hệ thống tiêu chuẩn & Hỗ trợ nghiệm xưởng uy tín.",
		author: "ISD",
		profile: "https://isdvietnam.vn",
		ogImage: "logo.png",
		lang: "vi",
		timezone: "Asia/Ho_Chi_Minh",
		dir: "ltr",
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
	socials: [{ name: "mail", url: "mailto:isd.vn.ltd@gmail.com" }],
	shareLinks: [
		{ name: "facebook", url: "https://www.facebook.com/sharer.php?u=" },
		{ name: "mail", url: "mailto:?subject=Xem%20trang%20nay&body=" },
	],
});
