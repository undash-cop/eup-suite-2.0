export function indiaDateKey(value: Date = new Date()) {
	return value.toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });
}

export function shiftIndiaDate(key: string, days: number) {
	const [year, month, day] = key.split('-').map(Number);
	return new Date(Date.UTC(year, month - 1, day + days)).toISOString().slice(0, 10);
}

export function indiaWeekStartKey(value: Date = new Date()) {
	const weekday = new Intl.DateTimeFormat('en-US', {
		timeZone: 'Asia/Kolkata',
		weekday: 'short',
	}).format(value);
	const order = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
	const index = Math.max(0, order.indexOf(weekday));
	return shiftIndiaDate(indiaDateKey(value), -index);
}

export function whatsappChatUrl(phone: string | null | undefined, message: string) {
	let digits = (phone ?? '').replace(/\D/g, '');
	if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
	if (digits.length === 10 && '6789'.includes(digits[0] ?? '')) digits = `91${digits}`;
	if (!digits || !message.trim()) return null;
	return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function followUpActions(
	draft: { message: string; actions: Array<{ title: string; href: string }> },
	phone?: string | null,
) {
	const fallback = whatsappChatUrl(phone, draft.message);
	return draft.actions
		.map((action) =>
			action.title === 'Open WhatsApp' && (!action.href || action.href === '#') && fallback
				? { ...action, href: fallback }
				: action,
		)
		.filter((action) => action.href && action.href !== '#');
}
