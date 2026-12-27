export const DateUtil = {
	format(time: number) {
		return new Date(time).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' });
	},
}
