import fibs from './fibs.js';

describe('Fibonacci sequence iteration module', () => {
	test('n = 0', () => {
		expect(fibs(0)).toEqual([0]);
	});

	test('n = 1', () => {
		expect(fibs(1)).toEqual([0, 1]);
	});

	test('n = 2', () => {
		expect(fibs(2)).toEqual([0, 1, 1]);
	});

	test('n = 5', () => {
		expect(fibs(5)).toEqual([0, 1, 1, 2, 3, 5]);
	});

	test('n = 7', () => {
		expect(fibs(7)).toEqual([0, 1, 1, 2, 3, 5, 8, 13]);
	});
});
