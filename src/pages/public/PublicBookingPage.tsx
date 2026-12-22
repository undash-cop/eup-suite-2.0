import { useMemo, useState, type FormEvent } from 'react';
import { useParams } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Field, Input, Textarea } from '@/components/ui/Field';
import { ApiError, v2 } from '@/lib/api';
import { useSafeQuery } from '@/lib/query';

function dayKey(iso: string, timeZone: string) {
	return new Date(iso).toLocaleDateString('en-CA', { timeZone });
}

function formatDay(iso: string, timeZone: string) {
	return new Date(iso).toLocaleDateString('en-IN', {
		timeZone,
		weekday: 'short',
		day: 'numeric',
		month: 'short',
		year: 'numeric',
	});
}

function formatTime(iso: string, timeZone: string) {
	return new Date(iso).toLocaleTimeString('en-IN', {
		timeZone,
		hour: '2-digit',
		minute: '2-digit',
	});
}

export function PublicBookingPage() {
	const { pageId = '' } = useParams();
	const page = useSafeQuery(['public-booking', pageId], () => v2.publicBookingPage(pageId), null);
	const slotsQ = useSafeQuery(
		['public-booking-slots', pageId],
		() => v2.publicBookingSlots(pageId, 14),
		null,
	);
	const [selected, setSelected] = useState<string | null>(null);
	const [name, setName] = useState('');
	const [email, setEmail] = useState('');
	const [phone, setPhone] = useState('');
	const [notes, setNotes] = useState('');
	const [done, setDone] = useState(false);
	const [error, setError] = useState('');
	const [busy, setBusy] = useState(false);

	const tz = page.data?.timezone || slotsQ.data?.timezone || 'Asia/Kolkata';
	const slots = slotsQ.data?.slots ?? [];

	const byDay = useMemo(() => {
		const map = new Map<string, string[]>();
		for (const slot of slots) {
			const key = dayKey(slot, tz);
			const list = map.get(key) ?? [];
			list.push(slot);
			map.set(key, list);
		}
		return [...map.entries()];
	}, [slots, tz]);

	const onSubmit = async (e: FormEvent) => {
		e.preventDefault();
		if (!selected) {
			setError('Pick a time slot');
			return;
		}
		setBusy(true);
		setError('');
		try {
			await v2.bookPublicSlot(pageId, {
				starts_at: selected,
				guest_name: name.trim(),
				guest_email: email.trim() || undefined,
				guest_phone: phone.trim() || undefined,
				notes: notes.trim() || undefined,
			});
			setDone(true);
		} catch (err) {
			setError(
				err instanceof ApiError
					? 'Could not book — slot may be taken or page unpublished.'
					: 'Booking failed',
			);
		} finally {
			setBusy(false);
		}
	};

	if (page.isLoading) {
		return (
			<div className="atmosphere flex min-h-screen items-center justify-center">
				<p className="text-muted">Loading schedule…</p>
			</div>
		);
	}

	if (!page.data) {
		return (
			<div className="atmosphere flex min-h-screen items-center justify-center px-4 text-center">
				<div>
					<p className="font-display text-2xl font-bold">Schedule unavailable</p>
					<p className="mt-2 text-muted">This booking page is not published.</p>
				</div>
			</div>
		);
	}

	return (
		<div className="atmosphere flex min-h-screen items-center justify-center px-4 py-10">
			<form onSubmit={(e) => void onSubmit(e)} className="data-panel w-full max-w-lg space-y-5 p-6">
				<p className="eyebrow">EUP Suite 3.0</p>
				<div>
					<h1 className="font-display text-2xl font-bold">{page.data.title}</h1>
					{page.data.description ? (
						<p className="mt-2 text-sm text-muted">{page.data.description}</p>
					) : null}
					<p className="mt-2 text-xs text-muted">
						{page.data.duration_minutes} minutes
						{page.data.location ? ` · ${page.data.location}` : ''} · {tz}
					</p>
				</div>

				{done ? (
					<p className="rounded-[var(--radius-control)] bg-mist px-3 py-3 text-sm">
						You&apos;re booked
						{selected ? ` for ${formatDay(selected, tz)} at ${formatTime(selected, tz)}` : ''}. We added
						you to the pipeline.
					</p>
				) : (
					<>
						<div>
							<p className="mb-2 text-xs font-semibold text-muted">Pick a time</p>
							{slotsQ.isLoading ? (
								<p className="text-sm text-muted">Loading slots…</p>
							) : byDay.length ? (
								<div className="max-h-64 space-y-3 overflow-y-auto pr-1">
									{byDay.map(([day, daySlots]) => (
										<div key={day}>
											<p className="mb-1.5 text-xs font-semibold">{formatDay(daySlots[0], tz)}</p>
											<div className="flex flex-wrap gap-2">
												{daySlots.map((slot) => (
													<button
														key={slot}
														type="button"
														className={
															selected === slot
																? 'rounded-[var(--radius-control)] border border-teal bg-mist px-3 py-1.5 text-xs font-semibold text-teal-deep'
																: 'rounded-[var(--radius-control)] border border-line px-3 py-1.5 text-xs font-semibold'
														}
														onClick={() => setSelected(slot)}
													>
														{formatTime(slot, tz)}
													</button>
												))}
											</div>
										</div>
									))}
								</div>
							) : (
								<p className="text-sm text-muted">No open slots in the next two weeks.</p>
							)}
						</div>

						<Field label="Your name">
							<Input required value={name} onChange={(e) => setName(e.target.value)} />
						</Field>
						<Field label="Email">
							<Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
						</Field>
						<Field label="Phone">
							<Input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
						</Field>
						<Field label="Notes">
							<Textarea value={notes} onChange={(e) => setNotes(e.target.value)} />
						</Field>
						{error ? <p className="text-sm text-coral">{error}</p> : null}
						<Button type="submit" variant="dark" disabled={busy || !selected} className="w-full">
							{busy ? 'Booking…' : 'Confirm booking'}
						</Button>
					</>
				)}
			</form>
		</div>
	);
}
