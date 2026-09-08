import { describe, expect, test } from 'bun:test';
import { formatDate } from './formatDate';

describe('formatDate', () => {
	// Use a fixed UTC date: 2024-03-15T10:30:00Z
	const date = new Date('2024-03-15T10:30:00Z');

	test('formats date as DD/MM/YYYY', () => {
		expect(formatDate(date, 'UTC')).toBe('15/03/2024');
	});

	test('applies timezone offset (Asia/Ho_Chi_Minh = UTC+7)', () => {
		expect(formatDate(date, 'Asia/Ho_Chi_Minh')).toBe('15/03/2024');
	});

	test('date shifts across day boundary with timezone', () => {
		// 2024-01-01T01:00:00Z in UTC+7 = 2024-01-01 08:00 → same day
		const newYear = new Date('2024-01-01T01:00:00Z');
		expect(formatDate(newYear, 'Asia/Ho_Chi_Minh')).toBe('01/01/2024');
	});

	test('date shifts to next day in positive timezone', () => {
		// 2024-03-15T23:00:00Z in UTC+7 = 2024-03-16 06:00
		const lateUtc = new Date('2024-03-15T23:00:00Z');
		expect(formatDate(lateUtc, 'Asia/Ho_Chi_Minh')).toBe('16/03/2024');
	});

	test('date shifts to previous day in negative timezone', () => {
		// 2024-03-15T02:00:00Z in America/New_York (UTC-4 DST) = 2024-03-14 22:00
		const earlyUtc = new Date('2024-03-15T02:00:00Z');
		expect(formatDate(earlyUtc, 'America/New_York')).toBe('14/03/2024');
	});

	test('pads single-digit day and month', () => {
		const jan = new Date('2024-01-05T12:00:00Z');
		expect(formatDate(jan, 'UTC')).toBe('05/01/2024');
	});

	test('handles end of year', () => {
		const dec31 = new Date('2024-12-31T12:00:00Z');
		expect(formatDate(dec31, 'UTC')).toBe('31/12/2024');
	});

	test('handles leap year date', () => {
		const leapDay = new Date('2024-02-29T12:00:00Z');
		expect(formatDate(leapDay, 'UTC')).toBe('29/02/2024');
	});
});
