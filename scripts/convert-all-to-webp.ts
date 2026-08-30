/**
 * Script that searches all images (*.png, *.jpeg, *.jpg, *.tiff, *.bmp) in input directory
 * (default to "./") and converts them to WebP using native Bun.Image and Bun.file.
 *
 * It will replace the original image file with the .webp file (and delete the original file if extension differs),
 * and automatically search & replace references in code/content files (.astro, .md, .mdx, .ts, .tsx, .js, .jsx, .html, .json, .css, .jsonc, .webmanifest).
 *
 * Usage:
 *   bun scripts/convert-all-to-webp.ts [directory] [--delete | -d] [--quality=80] [--no-replace]
 *
 * Example:
 *   # convert all images in ./assets/images to webp and replace references in code
 *   bun scripts/convert-all-to-webp.ts ./assets/images
 *
 *   # delete original images after conversion
 *   bun scripts/convert-all-to-webp.ts ./assets/images -d
 *   bun scripts/convert-all-to-webp.ts -d
 *
 *   # set quality to 80
 *   bun scripts/convert-all-to-webp.ts ./assets/images --quality=80
 */

const targetDir =
	process.argv.find(
		(arg) =>
			!arg.startsWith('-') &&
			arg !== process.argv[0] &&
			arg !== process.argv[1],
	) || './';

const deleteOriginal = process.argv.some(
	(arg) => arg === '--delete' || arg === '-d',
);

const replaceCodeRefs = !process.argv.some(
	(arg) => arg === '--no-replace',
);

const qualityArg = process.argv.find((arg) => arg.startsWith('--quality='));
const quality = qualityArg
	? Number(qualityArg.split('=')[1])
	: Number(process.env.QUALITY || 82);

// Default ignored directories regardless of .gitignore
const DEFAULT_IGNORED_DIRS = [
	'node_modules',
	'.git',
	'.astro',
	'dist',
	'pagefind',
	'.gemini',
	'.agents',
];

async function loadGitignorePatterns(): Promise<(path: string) => boolean> {
	const gitignoreFile = Bun.file('.gitignore');
	if (!(await gitignoreFile.exists())) {
		return () => false;
	}

	const content = await gitignoreFile.text();
	const lines = content
		.split('\n')
		.map((line) => line.trim())
		.filter((line) => line && !line.startsWith('#'));

	const matchers = lines.map((pattern) => {
		const cleanPattern = pattern.replace(/\/$/, '');
		return {
			globExact: new Bun.Glob(cleanPattern),
			globDeep: new Bun.Glob(`${cleanPattern}/**`),
			globAnywhere: new Bun.Glob(`**/${cleanPattern}/**`),
			globAnywhereExact: new Bun.Glob(`**/${cleanPattern}`),
		};
	});

	return (filePath: string) => {
		const normalized = filePath.replace(/^\.\//, '').replace(/\\/g, '/');
		return matchers.some(
			(m) =>
				m.globExact.match(normalized) ||
				m.globDeep.match(normalized) ||
				m.globAnywhere.match(normalized) ||
				m.globAnywhereExact.match(normalized),
		);
	};
}

function replaceExtWithWebp(filePath: string): string {
	const lastDot = filePath.lastIndexOf('.');
	return lastDot === -1
		? `${filePath}.webp`
		: `${filePath.slice(0, lastDot)}.webp`;
}

function getFileName(filePath: string): string {
	const lastSlash = Math.max(
		filePath.lastIndexOf('/'),
		filePath.lastIndexOf('\\'),
	);
	return lastSlash === -1 ? filePath : filePath.slice(lastSlash + 1);
}

const isGitignored = await loadGitignorePatterns();
const cleanTargetDir = targetDir.replace(/\/$/, '');

console.log(
	`🔍 Scanning "${cleanTargetDir}" for images to convert to WebP (quality: ${quality})...`,
);

const imageGlob = new Bun.Glob(
	'**/*.{png,jpg,jpeg,tiff,bmp,PNG,JPG,JPEG,TIFF,BMP}',
);

interface ConvertedPair {
	originalPath: string; // e.g. "public/images/box.png"
	newPath: string;      // e.g. "public/images/box.webp"
	originalPublicPath?: string; // e.g. "/images/box.png"
	newPublicPath?: string;      // e.g. "/images/box.webp"
	originalName: string; // e.g. "box.png"
	newName: string;      // e.g. "box.webp"
}

const convertedFiles: ConvertedPair[] = [];

for await (const match of imageGlob.scan({ cwd: cleanTargetDir, dot: false })) {
	const normalizedMatch = match.replace(/\\/g, '/');
	const fullPath =
		cleanTargetDir === '.'
			? normalizedMatch
			: `${cleanTargetDir}/${normalizedMatch}`;

	// Skip ignored directories
	const pathSegments = fullPath.split('/');
	if (pathSegments.some((segment) => DEFAULT_IGNORED_DIRS.includes(segment))) {
		continue;
	}

	// Skip .gitignore matches
	if (isGitignored(fullPath) || isGitignored(normalizedMatch)) {
		continue;
	}

	const fileName = getFileName(fullPath);

	// Skip special favicon/apple-touch pngs
	if (
		fileName.startsWith('android-chrome-') ||
		fileName.startsWith('apple-touch-') ||
		fileName.startsWith('favicon-')
	) {
		continue;
	}

	const outputPath = replaceExtWithWebp(fullPath);

	try {
		const inputFile = Bun.file(fullPath);
		const beforeSize = inputFile.size;

		const outputFile = Bun.file(outputPath);
		await inputFile.image().webp({ quality }).write(outputFile);

		const afterSize = outputFile.size;
		const saved = (((beforeSize - afterSize) / beforeSize) * 100).toFixed(1);

		console.log(
			`✓ Converted: ${fullPath} -> ${outputPath} [${(beforeSize / 1024).toFixed(1)}KB -> ${(afterSize / 1024).toFixed(1)}KB, -${saved}%]`,
		);

		const newFileName = getFileName(outputPath);
		const originalPublic = fullPath.startsWith('public/')
			? fullPath.replace(/^public/, '')
			: undefined;
		const newPublic = outputPath.startsWith('public/')
			? outputPath.replace(/^public/, '')
			: undefined;

		convertedFiles.push({
			originalPath: fullPath,
			newPath: outputPath,
			originalPublicPath: originalPublic,
			newPublicPath: newPublic,
			originalName: fileName,
			newName: newFileName,
		});

		if (deleteOriginal && fullPath !== outputPath) {
			await inputFile.delete();
			console.log(`  Deleted original: ${fullPath}`);
		}
	} catch (err) {
		console.error(`✗ Error converting ${fullPath}:`, err);
	}
}

console.log('✨ All images converted to WebP successfully!');

if (replaceCodeRefs && convertedFiles.length > 0) {
	console.log('\n📝 Scanning and updating file references across the project...');

	// Build replacement rules, longest/most-specific matches first
	const replacements: { search: string; replace: string }[] = [];

	for (const item of convertedFiles) {
		if (item.originalPublicPath && item.newPublicPath) {
			replacements.push({
				search: item.originalPublicPath,
				replace: item.newPublicPath,
			});
		}
		replacements.push({
			search: item.originalPath,
			replace: item.newPath,
		});
		// Also replace filename directly
		replacements.push({
			search: item.originalName,
			replace: item.newName,
		});
	}

	// Remove duplicates and sort by length descending to prevent partial substring collisions
	const uniqueReplacements = Array.from(
		new Map(replacements.map((r) => [r.search, r.replace])).entries(),
	)
		.map(([search, replace]) => ({ search, replace }))
		.sort((a, b) => b.search.length - a.search.length);

	const codeGlob = new Bun.Glob(
		'**/*.{astro,md,mdx,ts,tsx,js,jsx,html,json,jsonc,webmanifest,css,scss,yaml,yml}',
	);

	let modifiedCount = 0;

	for await (const match of codeGlob.scan({ cwd: '.', dot: false })) {
		const normalized = match.replace(/\\/g, '/');

		// Skip ignored dirs or gitignore
		const segments = normalized.split('/');
		if (segments.some((s) => DEFAULT_IGNORED_DIRS.includes(s))) {
			continue;
		}
		if (isGitignored(normalized)) {
			continue;
		}
		// Skip scripts/convert-all-to-webp.ts itself
		if (normalized.endsWith('convert-all-to-webp.ts')) {
			continue;
		}

		try {
			const file = Bun.file(normalized);
			const originalText = await file.text();
			let updatedText = originalText;
			let changedInFile = 0;

			for (const { search, replace } of uniqueReplacements) {
				if (updatedText.includes(search)) {
					// Count occurrences and replace all
					const occurrences = updatedText.split(search).length - 1;
					if (occurrences > 0) {
						updatedText = updatedText.replaceAll(search, replace);
						changedInFile += occurrences;
					}
				}
			}

			if (changedInFile > 0 && updatedText !== originalText) {
				await Bun.write(normalized, updatedText);
				modifiedCount++;
				console.log(`  ✓ Updated ${normalized} (${changedInFile} reference${changedInFile > 1 ? 's' : ''})`);
			}
		} catch (err) {
			console.error(`  ✗ Error updating ${normalized}:`, err);
		}
	}

	console.log(`\n🎉 References updated in ${modifiedCount} file(s)!`);
}
