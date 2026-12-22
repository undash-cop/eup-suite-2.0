export function supplyDefaults(orgState?: string | null, clientState?: string | null) {
	const org = (orgState ?? '').trim();
	const client = (clientState ?? '').trim();
	return {
		place: client || org || '29',
		sameState: !org || !client || org === client,
	};
}

export function invoiceAmountDue(invoice: {
	total: number;
	amount_paid?: number;
	amount_credited?: number;
}) {
	return Math.max(
		0,
		Number(invoice.total) - Number(invoice.amount_credited ?? 0) - Number(invoice.amount_paid ?? 0),
	);
}

export function invoiceDisplayStatus(invoice: {
	total: number;
	payment_status: string;
	document_type?: string;
	amount_paid?: number;
	amount_credited?: number;
}) {
	if ((invoice.document_type ?? 'tax_invoice') === 'credit_note') return invoice.payment_status;
	const due = invoiceAmountDue(invoice);
	if (due > 0) return Number(invoice.amount_paid ?? 0) > 0 ? 'partial' : 'unpaid';
	if (Number(invoice.amount_credited ?? 0) >= Number(invoice.total) && Number(invoice.total) > 0) {
		return 'credited';
	}
	return 'paid';
}
