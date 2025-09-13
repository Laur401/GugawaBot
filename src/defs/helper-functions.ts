export function daysInMonth(month: number): number;
export function daysInMonth(date: Date): number;
export function daysInMonth(arg: Date | number) {
	let date: Date;
	if (typeof arg === 'number') {
		date = new Date(new Date().getFullYear(), arg);
	} else date = arg;
	const year = date.getFullYear();
	const month = date.getMonth() + 1;
	return new Date(year, month, 0).getDate();
}

export function isBetweenValues(input: number, aExcl: number, bIncl: number) {
	return input > aExcl && input <= bIncl;
}
