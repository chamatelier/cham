import { describe, expect, test } from 'bun:test';
import { kebabcase, slugify, slugifyAll, slugifyStr } from './slugify';

describe('kebabcase', () => {
	test('converts camelCase', () => {
		expect(kebabcase('helloWorld')).toBe('hello-world');
	});

	test('converts PascalCase', () => {
		expect(kebabcase('HelloWorld')).toBe('hello-world');
	});

	test('converts spaces', () => {
		expect(kebabcase('Hello World')).toBe('hello-world');
	});

	test('converts underscores', () => {
		expect(kebabcase('hello_world')).toBe('hello-world');
	});

	test('converts mixed separators', () => {
		expect(kebabcase('Hello_World Test')).toBe('hello-world-test');
	});

	test('handles multiple consecutive spaces', () => {
		expect(kebabcase('hello   world')).toBe('hello-world');
	});

	test('handles multiple consecutive underscores', () => {
		expect(kebabcase('hello___world')).toBe('hello-world');
	});

	test('returns lowercase for single word', () => {
		expect(kebabcase('Hello')).toBe('hello');
	});

	test('handles already kebab-case', () => {
		expect(kebabcase('hello-world')).toBe('hello-world');
	});

	test('handles empty string', () => {
		expect(kebabcase('')).toBe('');
	});

	test('converts multi-hump camelCase', () => {
		expect(kebabcase('myVariableName')).toBe('my-variable-name');
	});

	test('preserves Chinese characters', () => {
		expect(kebabcase('你好世界')).toBe('你好世界');
	});

	test('converts Chinese with spaces', () => {
		expect(kebabcase('你好 世界')).toBe('你好-世界');
	});

	test('converts mixed Chinese and English with spaces', () => {
		expect(kebabcase('Hello 世界')).toBe('hello-世界');
	});

	test('converts mixed Chinese and camelCase English', () => {
		expect(kebabcase('helloWorld 你好')).toBe('hello-world-你好');
	});

	test('converts Chinese with underscores', () => {
		expect(kebabcase('前端_开发')).toBe('前端-开发');
	});

	test('converts Vietnamese with spaces', () => {
		expect(kebabcase('Xin chào thế giới')).toBe('xin-chào-thế-giới');
	});

	test('converts mixed Vietnamese and English with spaces', () => {
		expect(kebabcase('Hello Việt Nam')).toBe('hello-việt-nam');
	});

	test('converts Vietnamese with underscores', () => {
		expect(kebabcase('làng_nghề_sơn_mài')).toBe('làng-nghề-sơn-mài');
	});
});

describe('slugify', () => {
	test('converts spaces to hyphens', () => {
		expect(slugify('Hello World')).toBe('hello-world');
	});

	test('lowercases text', () => {
		expect(slugify('HELLO')).toBe('hello');
	});

	test('strips accented characters', () => {
		expect(slugify('café')).toBe('cafe');
	});

	test('strips accents from multiple characters', () => {
		expect(slugify('résumé naïve')).toBe('resume-naive');
	});

	test('strips Vietnamese accents', () => {
		expect(slugify('Xin chào thế giới')).toBe('xin-chao-the-gioi');
		expect(slugify('Tiếng Việt')).toBe('tieng-viet');
	});

	test('removes special characters', () => {
		expect(slugify('Hello & World!')).toBe('hello-world');
	});

	test('deduplicates consecutive hyphens', () => {
		expect(slugify('hello---world')).toBe('hello-world');
	});

	test('trims whitespace', () => {
		expect(slugify('  hello world  ')).toBe('hello-world');
	});

	test('collapses multiple spaces into one hyphen', () => {
		expect(slugify('hello   world')).toBe('hello-world');
	});

	test('preserves numbers', () => {
		expect(slugify('E2E Testing')).toBe('e2e-testing');
	});

	test('handles empty string', () => {
		expect(slugify('')).toBe('');
	});

	test('handles string with only special characters', () => {
		expect(slugify('!@#$%')).toBe('');
	});
});

describe('slugifyStr', () => {
	test('uses slugify for Latin strings', () => {
		expect(slugifyStr('Hello World')).toBe('hello-world');
	});

	test('uses slugify for E2E style strings', () => {
		expect(slugifyStr('E2E Testing')).toBe('e2e-testing');
	});

	test('uses kebabcase for Chinese strings', () => {
		expect(slugifyStr('你好世界')).toBe('你好世界');
	});

	test('uses kebabcase for mixed Chinese and English', () => {
		expect(slugifyStr('Hello 世界')).toBe('hello-世界');
	});

	test('uses kebabcase for Vietnamese strings', () => {
		expect(slugifyStr('Xin chào thế giới')).toBe('xin-chào-thế-giới');
		expect(slugifyStr('Tiếng Việt')).toBe('tiếng-việt');
	});

	test('uses kebabcase for mixed Vietnamese and English', () => {
		expect(slugifyStr('Hello Việt Nam')).toBe('hello-việt-nam');
	});

	test('handles camelCase Latin strings', () => {
		expect(slugifyStr('helloWorld')).toBe('helloworld');
	});

	test('handles strings with special characters', () => {
		expect(slugifyStr('Hello & World')).toBe('hello-world');
	});

	test('handles empty string', () => {
		expect(slugifyStr('')).toBe('');
	});
});

describe('slugifyAll', () => {
	test('slugifies an array of strings', () => {
		expect(slugifyAll(['Hello World', 'Foo Bar'])).toEqual([
			'hello-world',
			'foo-bar',
		]);
	});

	test('handles mixed Latin and Chinese', () => {
		expect(slugifyAll(['Hello World', '你好世界'])).toEqual([
			'hello-world',
			'你好世界',
		]);
	});

	test('handles mixed Latin and Vietnamese', () => {
		expect(slugifyAll(['Hello World', 'Tiếng Việt'])).toEqual([
			'hello-world',
			'tiếng-việt',
		]);
	});

	test('handles empty array', () => {
		expect(slugifyAll([])).toEqual([]);
	});
});
