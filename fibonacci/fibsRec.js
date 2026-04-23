export default function fibsRec(n) {
	if (n === 0) return [0];
	if (n === 1) return [0, 1];

	let arr = [];

	let sequence = fibsRec(n - 1);
	sequence.push(
		sequence[sequence.length - 1] + sequence[sequence.length - 2],
	);
	console.log(sequence);
	return sequence;
}
fibsRec(6);
