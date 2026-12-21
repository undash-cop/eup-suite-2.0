import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Field, Input, Select, Textarea } from '@/components/ui/Field';
import { ApiError, v2 } from '@/lib/api';
import { useSafeQuery } from '@/lib/query';

export function PublicFormPage() {
	const { formId = '' } = useParams();
	const [search] = useSearchParams();
	const embed = search.get('embed') === '1';
	const form = useSafeQuery(['public-form', formId], () => v2.publicForm(formId), null);
	const [values, setValues] = useState<Record<string, string>>({});
	const [done, setDone] = useState(false);
	const [error, setError] = useState('');
	const [busy, setBusy] = useState(false);

	const shellClass = useMemo(
		() =>
			embed
				? 'flex min-h-0 items-start justify-center bg-transparent px-2 py-2'
				: 'atmosphere flex min-h-screen items-center justify-center px-4 py-10',
		[embed],
	);

	useEffect(() => {
		const siteKey = form.data?.org_id;
		if (!siteKey || !formId) return;
		void v2
			.trackPixel({
				site_key: siteKey,
				kind: 'form_view',
				form_id: formId,
				path: window.location.pathname,
				referrer: document.referrer || undefined,
			})
			.catch(() => undefined);
	}, [form.data?.org_id, formId]);

	const fields = form.data?.fields?.length
		? form.data.fields
		: [
				{ key: 'name', label: 'Name', type: 'text', required: true },
				{ key: 'email', label: 'Email', type: 'email' },
				{ key: 'phone', label: 'Phone', type: 'tel' },
			];

	const onSubmit = async (e: FormEvent) => {
		e.preventDefault();
		setBusy(true);
		setError('');
		try {
			await v2.submitPublicForm(formId, { ...values, _hp: '' });
			setDone(true);
		} catch (err) {
			if (err instanceof ApiError) {
				const body = err.body as { error?: string; detail?: string } | string | null;
				const detail =
					typeof body === 'string'
						? body
						: typeof body?.error === 'string'
							? body.error
							: typeof body?.detail === 'string'
								? body.detail
								: '';
				setError(detail || 'Could not submit — form may be unpublished.');
			} else {
				setError('Submit failed');
			}
		} finally {
			setBusy(false);
		}
	};

	if (form.isLoading) {
		return (
			<div className={shellClass}>
				<p className="text-muted">Loading form…</p>
			</div>
		);
	}

	if (form.isError || !form.data) {
		return (
			<div className={`${shellClass} text-center`}>
				<div>
					<p className="font-display text-2xl font-bold">Form unavailable</p>
					<p className="mt-2 text-muted">This capture form is not published.</p>
				</div>
			</div>
		);
	}

	return (
		<div className={shellClass}>
			<form
				onSubmit={(e) => void onSubmit(e)}
				className={`w-full max-w-md space-y-4 ${embed ? 'p-2' : 'data-panel p-6'}`}
			>
				{form.data.org_logo_url ? (
					<img
						src={form.data.org_logo_url}
						alt=""
						className="h-10 w-auto max-w-[160px] object-contain"
					/>
				) : null}
				{form.data.org_name ? (
					<p className="eyebrow">{form.data.org_name}</p>
				) : embed ? null : (
					<p className="eyebrow">EUP Suite 3.0</p>
				)}
				<h1 className={`font-display font-bold ${embed ? 'text-xl' : 'text-2xl'}`}>{form.data.title}</h1>
				{done ? (
					<p className="rounded-[var(--radius-control)] bg-mist px-3 py-3 text-sm">
						Thanks — we received your details.
					</p>
				) : (
					<>
						{/* Honeypot for website embed / public bots */}
						<input
							type="text"
							name="_hp"
							tabIndex={-1}
							autoComplete="off"
							aria-hidden="true"
							className="absolute -left-[9999px] h-0 w-0 opacity-0"
							value={values._hp ?? ''}
							onChange={(e) => setValues({ ...values, _hp: e.target.value })}
						/>
						{fields.map((field) => {
							const required = Boolean(field.required);
							const value = values[field.key] ?? '';
							const onChange = (next: string) => setValues({ ...values, [field.key]: next });
							return (
								<Field key={field.key} label={field.label}>
									{field.type === 'textarea' ? (
										<Textarea
											required={required}
											value={value}
											onChange={(e) => onChange(e.target.value)}
										/>
									) : field.type === 'select' ? (
										<Select
											required={required}
											value={value}
											onChange={(e) => onChange(e.target.value)}
										>
											<option value="">Select…</option>
											{(field.options ?? []).map((opt) => (
												<option key={opt} value={opt}>
													{opt}
												</option>
											))}
										</Select>
									) : (
										<Input
											type={field.type || 'text'}
											required={required}
											value={value}
											onChange={(e) => onChange(e.target.value)}
										/>
									)}
								</Field>
							);
						})}
						{error ? <p className="text-sm text-coral">{error}</p> : null}
						<Button type="submit" variant="dark" disabled={busy} className="w-full">
							{busy ? 'Sending…' : 'Submit'}
						</Button>
					</>
				)}
				<p className="pt-1 text-center text-xs text-muted">
					Powered by{' '}
					<a
						href="https://eup.undash-cop.com"
						target="_blank"
						rel="noopener noreferrer"
						className="font-semibold text-teal-deep"
					>
						EUP Suite
					</a>
				</p>
			</form>
		</div>
	);
}
