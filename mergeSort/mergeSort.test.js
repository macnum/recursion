import mergeSort from './mergeSort.js';

describe('mergeSort', () => {
	test('sorts for an empty array', () => {
		expect(mergeSort([])).toEqual([]);
	});

	test('sorts for a single element in array', () => {
		expect(mergeSort([1])).toEqual([1]);
	});
	test('sorts for two elements in array', () => {
		expect(mergeSort([3, 1])).toEqual([1, 3]);
	});

	test('sorts an unsorted array', () => {
		expect(mergeSort([8, 3, 5, 4])).toEqual([3, 4, 5, 8]);
	});

	test('sorts already sorted array', () => {
		expect(mergeSort([1, 2, 3, 4])).toEqual([1, 2, 3, 4]);
	});

	test('sorts reverse order array', () => {
		expect(mergeSort([5, 4, 3, 2, 1])).toEqual([1, 2, 3, 4, 5]);
	});
	test('handles duplicates', () => {
		expect(mergeSort([4, 2, 2, 8, 3])).toEqual([2, 2, 3, 4, 8]);
	});
});
