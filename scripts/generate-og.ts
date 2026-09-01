import fs from 'node:fs';
import path from 'node:path';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';

async function fetchGoogleFontTTF(
	family: string,
	weight: number = 400,
): Promise<ArrayBuffer> {
	const cssUrl = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family)}:wght@${weight}&display=swap`;
	const css = await fetch(cssUrl).then((r) => r.text());
	const urls = [...css.matchAll(/src: url\((https:[^)]+\.ttf)\)/g)].map(
		(m) => m[1],
	);

	if (urls.length === 0) {
		throw new Error(`No TTF font found in CSS for ${family} ${weight}`);
	}

	const fontRes = await fetch(urls[0]);
	if (!fontRes.ok)
		throw new Error(
			`Failed to download font TTF: ${fontRes.status} ${fontRes.statusText}`,
		);
	return await fontRes.arrayBuffer();
}

async function generateOgImage() {
	console.log(
		'Fetching Google Fonts for OG Image with full Vietnamese glyphs...',
	);

	const [interRegular, interMedium, interBold, playfairBold] =
		await Promise.all([
			fetchGoogleFontTTF('Inter', 400),
			fetchGoogleFontTTF('Inter', 500),
			fetchGoogleFontTTF('Inter', 700),
			fetchGoogleFontTTF('Playfair Display', 700),
		]);

	// Render crisp Gold Logo from vector SVG
	const rawLogoSvg = fs.readFileSync(
		path.join(process.cwd(), 'public', 'logo', 'SVG', '2.svg'),
		'utf8',
	);
	const goldSvg = rawLogoSvg.replace(
		/\.st0\{fill:#203555;\}/g,
		'.st0{fill:#dfb77c;}',
	);
	const resvgLogo = new Resvg(goldSvg, {
		fitTo: { mode: 'width', value: 600 },
	});
	const logoPng = resvgLogo.render().asPng();
	const logoBase64 = `data:image/png;base64,${Buffer.from(logoPng).toString('base64')}`;

	console.log('Rendering SVG layout via Satori...');

	const svg = await satori(
		{
			type: 'div',
			props: {
				style: {
					height: '100%',
					width: '100%',
					display: 'flex',
					flexDirection: 'column',
					alignItems: 'center',
					justifyContent: 'center',
					backgroundColor: '#090f1d',
					backgroundImage:
						'radial-gradient(circle at 50% 32%, #182642 0%, #090f1d 75%)',
					fontFamily: 'Inter',
					position: 'relative',
					padding: '40px',
					boxSizing: 'border-box',
				},
				children: [
					// Outer delicate metallic frame
					{
						type: 'div',
						props: {
							style: {
								position: 'absolute',
								top: '24px',
								left: '24px',
								right: '24px',
								bottom: '24px',
								border: '1px solid rgba(223, 183, 124, 0.4)',
								borderRadius: '16px',
							},
						},
					},
					// Inner border
					{
						type: 'div',
						props: {
							style: {
								position: 'absolute',
								top: '34px',
								left: '34px',
								right: '34px',
								bottom: '34px',
								border: '1px solid rgba(223, 183, 124, 0.16)',
								borderRadius: '10px',
							},
						},
					},
					// Corner flourish accents
					{
						type: 'div',
						props: {
							style: {
								position: 'absolute',
								top: '20px',
								left: '20px',
								width: '20px',
								height: '20px',
								borderTop: '2.5px solid #dfb77c',
								borderLeft: '2.5px solid #dfb77c',
							},
						},
					},
					{
						type: 'div',
						props: {
							style: {
								position: 'absolute',
								top: '20px',
								right: '20px',
								width: '20px',
								height: '20px',
								borderTop: '2.5px solid #dfb77c',
								borderRight: '2.5px solid #dfb77c',
							},
						},
					},
					{
						type: 'div',
						props: {
							style: {
								position: 'absolute',
								bottom: '20px',
								left: '20px',
								width: '20px',
								height: '20px',
								borderBottom: '2.5px solid #dfb77c',
								borderLeft: '2.5px solid #dfb77c',
							},
						},
					},
					{
						type: 'div',
						props: {
							style: {
								position: 'absolute',
								bottom: '20px',
								right: '20px',
								width: '20px',
								height: '20px',
								borderBottom: '2.5px solid #dfb77c',
								borderRight: '2.5px solid #dfb77c',
							},
						},
					},

					// Center Core Content
					{
						type: 'div',
						props: {
							style: {
								display: 'flex',
								flexDirection: 'column',
								alignItems: 'center',
								justifyContent: 'center',
								textAlign: 'center',
								maxWidth: '980px',
							},
							children: [
								// Gold Emblem Logo
								{
									type: 'img',
									props: {
										src: logoBase64,
										style: {
											width: '230px',
											height: '230px',
											objectFit: 'contain',
											marginBottom: '12px',
											filter: 'drop-shadow(0 10px 24px rgba(0,0,0,0.6))',
										},
									},
								},
								// Tagline in Playfair Display
								{
									type: 'div',
									props: {
										style: {
											fontSize: '48px',
											fontFamily: 'Playfair Display',
											fontWeight: 700,
											color: '#ffffff',
											letterSpacing: '0.03em',
											marginBottom: '14px',
											lineHeight: 1.15,
											textShadow: '0 3px 14px rgba(0,0,0,0.7)',
										},
										children: 'A Touch to Remember',
									},
								},
								// Divider line with gold diamond
								{
									type: 'div',
									props: {
										style: {
											display: 'flex',
											alignItems: 'center',
											justifyContent: 'center',
											gap: '14px',
											marginBottom: '18px',
											width: '340px',
										},
										children: [
											{
												type: 'div',
												props: {
													style: {
														flex: 1,
														height: '1px',
														background:
															'linear-gradient(to right, transparent, rgba(223, 183, 124, 0.7))',
													},
												},
											},
											{
												type: 'div',
												props: {
													style: {
														width: '7px',
														height: '7px',
														backgroundColor: '#dfb77c',
														transform: 'rotate(45deg)',
													},
												},
											},
											{
												type: 'div',
												props: {
													style: {
														flex: 1,
														height: '1px',
														background:
															'linear-gradient(to left, transparent, rgba(223, 183, 124, 0.7))',
													},
												},
											},
										],
									},
								},
								// Subtitle / Craft Statement
								{
									type: 'div',
									props: {
										style: {
											fontSize: '23px',
											fontFamily: 'Inter',
											fontWeight: 400,
											color: '#f6ede3',
											lineHeight: 1.4,
											maxWidth: '860px',
											marginBottom: '26px',
											letterSpacing: '0.01em',
											textShadow: '0 2px 8px rgba(0,0,0,0.5)',
										},
										children:
											'Thiết kế sáng tạo • In ấn cao cấp • Hệ sinh thái thủ công đương đại',
									},
								},
								// Bottom pill with domain & status
								{
									type: 'div',
									props: {
										style: {
											display: 'flex',
											alignItems: 'center',
											gap: '8px',
											background: 'rgba(223, 183, 124, 0.12)',
											border: '1px solid rgba(223, 183, 124, 0.4)',
											padding: '8px 28px',
											borderRadius: '9999px',
										},
										children: [
											{
												type: 'span',
												props: {
													style: {
														fontSize: '16px',
														fontFamily: 'Inter',
														fontWeight: 700,
														letterSpacing: '0.2em',
														textTransform: 'uppercase',
														color: '#dfb77c',
													},
													children: 'cham-eby.pages.dev',
												},
											},
										],
									},
								},
							],
						},
					},
				],
			},
		},
		{
			width: 1200,
			height: 630,
			fonts: [
				{
					name: 'Inter',
					data: interRegular,
					weight: 400,
					style: 'normal',
				},
				{
					name: 'Inter',
					data: interMedium,
					weight: 500,
					style: 'normal',
				},
				{
					name: 'Inter',
					data: interBold,
					weight: 700,
					style: 'normal',
				},
				{
					name: 'Playfair Display',
					data: playfairBold,
					weight: 700,
					style: 'normal',
				},
			],
		},
	);

	console.log('Rendering PNG via Resvg...');
	const resvg = new Resvg(svg, {
		fitTo: {
			mode: 'width',
			value: 1200,
		},
	});
	const pngData = resvg.render();
	const pngBuffer = pngData.asPng();

	const outputPath = path.join(process.cwd(), 'public', 'og.webp');
	fs.writeFileSync(outputPath, pngBuffer);
	console.log(
		`✨ Successfully generated OG image at: ${outputPath} (${pngBuffer.length} bytes)`,
	);
}

generateOgImage().catch((err) => {
	console.error('Error generating OG image:', err);
	process.exit(1);
});
