export function convertTime(time: number): string {
	const hours = Math.floor(time / 60);
	const mins = Math.round(time) % 60;

	if (hours === 0 && mins > 0) {
		return formatMinName(mins);
	}
	if (mins === 0 && hours > 0) {
		return `~${formatHourName(hours)}`;
	}
	if (mins > 0 && hours > 0) {
		return `~${formatHourName(hours)} ${formatMinName(mins, true)}`;
	}

	return "неизвестно, рекомендуется уточнить";
}

function getRussianPlural(
	value: number,
	one: string,
	twoFour: string,
	many: string,
): string {
	const lastDigit = value % 10;
	const lastTwoDigits = value % 100;

	if (lastTwoDigits >= 11 && lastTwoDigits <= 14) {
		return many;
	}
	if (lastDigit === 1) {
		return one;
	}
	if (lastDigit >= 2 && lastDigit <= 4) {
		return twoFour;
	}
	return many;
}

function formatMinName(mins: number, removeTilda: boolean = false): string {
	const text = getRussianPlural(mins, "минута", "минуты", "минут");
	return `${removeTilda ? "" : "~"}${mins} ${text}`;
}

export function formatHourName(hour: number): string {
	const text = getRussianPlural(hour, "час", "часа", "часов");
	return `${hour} ${text}`;
}
