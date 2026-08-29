import { readdir, stat, unlink } from 'node:fs/promises';
import { join, parse } from 'node:path';

const targetDir = process.argv[2] || 'public';
const deleteOriginal =
	process.argv.includes('--delete') || process.argv.includes('-d');
const quality = Number(process.env.QUALITY || 82);

const SUPPORTED_EXTENSIONS = new Set([
	'.png',
	'.jpg',
	'.jpeg',
	'.tiff',
	'.gif',
]);

async function processDirectory(dir: string) {
	const entries = await readdir(dir, { withFileTypes: true });

	for (const entry of entries) {
		const fullPath = join(dir, entry.name);

		if (entry.isDirectory()) {
			// Skip node_modules, .git, dist, pagefind
			if (['node_modules', '.git', 'dist', 'pagefind'].includes(entry.name)) {
				continue;
			}
			await processDirectory(fullPath);
		} else if (entry.isFile()) {
			const { name, ext } = parse(entry.name);
			if (SUPPORTED_EXTENSIONS.has(ext.toLowerCase())) {
				// Don't overwrite if it's already a webmanifest / favicon png that requires png
				if (
					entry.name.startsWith('android-chrome-') ||
					entry.name.startsWith('apple-touch-') ||
					entry.name.startsWith('favicon-')
				) {
					continue;
				}

				const outputPath = join(dir, `${name}.webp`);

				try {
					const beforeStat = await stat(fullPath);
					await Bun.file(fullPath).image().webp({ quality }).write(outputPath);
					const afterStat = await stat(outputPath);

					const saved = (
						((beforeStat.size - afterStat.size) / beforeStat.size) *
						100
					).toFixed(1);
					console.log(
						`✓ Converted: ${fullPath} -> ${outputPath} [${(beforeStat.size / 1024).toFixed(1)}KB -> ${(afterStat.size / 1024).toFixed(1)}KB, -${saved}%]`,
					);

					if (deleteOriginal) {
						await unlink(fullPath);
						console.log(`  Removed original: ${fullPath}`);
					}
				} catch (err) {
					console.error(`✗ Error converting ${fullPath}:`, err);
				}
			}
		}
	}
}

console.log(
	`Scanning "${targetDir}" for images to convert to WebP (quality: ${quality})...`,
);
await processDirectory(targetDir);
console.log('Image conversion complete!');
