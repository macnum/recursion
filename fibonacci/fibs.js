export default function fibs(n) {
	let arr = [];
	if (n === 0) {
		arr.push(0);
		console.log(arr);
		return arr;
	}
	if (n === 1) {
		arr.push(0);
		arr.push(1);
		console.log(arr);
		return arr;
	} else {
		let prev = 0;
		let next = 1;
		let current;
		arr = [0, 1];
		for (let i = 2; i <= n; i++) {
			current = prev + next;
			arr.push(current);
			prev = next;
			next = current;
		}

		return arr;
	}
}

function fibsRec(n) {
	if (n === 0) return 0;
	if (n === 1) return 1;
}
