import { useState, type FormEvent } from 'react';
import { useParams } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Field, Input, Select, Textarea } from '@/components/ui/Field';
import { ApiError, v2 } from '@/lib/api';
import { useSafeQuery } from '@/lib/query';

export function PublicFormPage() {
	const { formId = '' } = useParams();
	const form = useSafeQuery(['public-form', formId], () => v2.publicForm(formId), null);
	const [values, setValues] = useState<Record<string, string>>({});
	const [done, setDone] = useState(false);
	const [error, setError] = useState('');
	const [busy, setBusy] = useState(false);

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
			await v2.submitPublicForm(formId, values);
			setDone(true);
		} catch (err) {
			setError(err instanceof ApiError ? 'Could not submit — form may be unpublished.' : 'Submit failed');
		} finally {
			setBusy(false);
		}
	};

	if (form.isLoading) {
		return (
			<div className="atmosphere flex min-h-screen items-center justify-center">
				<p className="text-muted">Loading form…</p>
			</div>
		);
	}

	if (!form.data) {
		return (
			<div className="atmosphere flex min-h-screen items-center justify-center px-4 text-center">
				<div>
					<p className="font-display text-2xl font-bold">Form unavailable</p>
					<p className="mt-2 text-muted">This capture form is not published.</p>
				</div>
			</div>
		);
	}

	return (
		<div className="atmosphere flex min-h-screen items-center justify-center px-4 py-10">
			<form
				onSubmit={(e) => void onSubmit(e)}
				className="data-panel w-full max-w-md space-y-4 p-6"
			>
				<p className="eyebrow">EUP Suite 3.0</p>
				<h1 className="font-display text-2xl font-bold">{form.data.title}</h1>
				{done ? (
					<p className="rounded-[var(--radius-control)] bg-mist px-3 py-3 text-sm">
						Thanks — we received your details.
					</p>
				) : (
					<>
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
			</form>
		</div>
	);
}
