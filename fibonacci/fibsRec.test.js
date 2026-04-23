import fibsRec from './fibsRec';

describe('Fibonacci sequence recursion module', () => {
	test('n = 0', () => {
		expect(fibsRec(0)).toEqual([0]);
	});

	test('n = 1', () => {
		expect(fibsRec(1)).toEqual([0, 1]);
	});

	test('n = 2', () => {
		expect(fibsRec(2)).toEqual([0, 1, 1]);
	});

	test('n = 5', () => {
		expect(fibsRec(5)).toEqual([0, 1, 1, 2, 3, 5]);
	});

	test('n = 7', () => {
		expect(fibsRec(7)).toEqual([0, 1, 1, 2, 3, 5, 8, 13]);
	});
});
