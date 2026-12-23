import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Field, Input } from '@/components/ui/Field';
import { trackEvent } from '@/lib/analytics';
import { ApiError, v2, type Organization } from '@/lib/api';
import { useApiMutation, useSafeQuery } from '@/lib/query';

const steps = ['Company', 'First lead', 'Done'] as const;

function apiErrorText(err: unknown): string {
	if (!(err instanceof ApiError)) return err instanceof Error ? err.message : 'Request failed';
	const body = err.body;
	if (typeof body === 'string') return body;
	if (body && typeof body === 'object') {
		const rec = body as { error?: unknown; detail?: unknown };
		if (typeof rec.error === 'string') return rec.error;
		if (typeof rec.detail === 'string') return rec.detail;
	}
	return err.message;
}

export function OnboardingPage() {
	const { data, error: loadError, isError } = useSafeQuery(
		['organization'],
		v2.organization,
		{ legal_name: '', gstin: '', state_code: '' } as Organization,
	);
	const updateOrg = useApiMutation(v2.updateOrganization, ['organization']);
	const createLead = useApiMutation(v2.createLead, ['leads', 'home']);
	const [step, setStep] = useState(0);
	const [legalName, setLegalName] = useState('');
	const [gstin, setGstin] = useState('');
	const [stateCode, setStateCode] = useState('29');
	const [upi, setUpi] = useState('');
	const [leadName, setLeadName] = useState('');
	const [leadEmail, setLeadEmail] = useState('');
	const [actionError, setActionError] = useState<string>();

	const current = {
		legal_name: legalName || data?.legal_name || '',
		gstin: gstin || data?.gstin || '',
		state_code: stateCode || data?.state_code || '',
		upi: upi || data?.bank_upi?.upi || '',
	};

	const authBlocked =
		isError && loadError instanceof ApiError && (loadError.status === 401 || loadError.status === 403);

	return (
		<div className="mx-auto max-w-xl space-y-6">
			<div>
				<p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-deep">Onboarding</p>
				<h1 className="font-display mt-2 text-3xl font-bold">Go live in three steps</h1>
				<p className="mt-2 text-muted">Org → GSTIN → first lead. Invoice when you are ready.</p>
			</div>
			{authBlocked ? (
				<p className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">
					API auth failed ({loadError.status}): {apiErrorText(loadError)}. Sign out, sign back in, and
					confirm the API was redeployed with suite JWKS settings.
				</p>
			) : null}
			{actionError ? (
				<p className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">{actionError}</p>
			) : null}
			<ol className="flex gap-2 text-xs font-semibold uppercase tracking-wide">
				{steps.map((label, i) => (
					<li
						key={label}
						className={`rounded-full px-3 py-1 ${i === step ? 'bg-ink text-paper' : 'bg-mist text-muted'}`}
					>
						{label}
					</li>
				))}
			</ol>

			{step === 0 ? (
				<div className="space-y-3 data-panel p-5">
					<Field label="Legal name">
						<Input
							value={current.legal_name}
							onChange={(e) => setLegalName(e.target.value)}
							placeholder="Acme Soft Pvt Ltd"
						/>
					</Field>
					<Field label="GSTIN">
						<Input value={current.gstin ?? ''} onChange={(e) => setGstin(e.target.value)} />
					</Field>
					<Field label="State code">
						<Input value={current.state_code ?? ''} onChange={(e) => setStateCode(e.target.value)} />
					</Field>
					<Field label="UPI VPA">
						<Input
							value={current.upi}
							onChange={(e) => setUpi(e.target.value)}
							placeholder="company@oksbi"
						/>
					</Field>
					<Button
						variant="dark"
						disabled={updateOrg.isPending || !current.legal_name || authBlocked}
						onClick={async () => {
							setActionError(undefined);
							try {
								await updateOrg.mutateAsync({
									legal_name: current.legal_name,
									gstin: current.gstin || undefined,
									state_code: current.state_code || undefined,
									bank_upi: {
										...(data?.bank_upi ?? {}),
										upi: current.upi.trim() || undefined,
									},
								});
								trackEvent('onboarding_step', { step: 'company' });
								setStep(1);
							} catch (err) {
								setActionError(apiErrorText(err));
							}
						}}
					>
						Save & continue
					</Button>
				</div>
			) : null}

			{step === 1 ? (
				<div className="space-y-3 data-panel p-5">
					<Field label="Lead name">
						<Input value={leadName} onChange={(e) => setLeadName(e.target.value)} />
					</Field>
					<Field label="Lead email">
						<Input value={leadEmail} onChange={(e) => setLeadEmail(e.target.value)} />
					</Field>
					<div className="flex flex-wrap gap-2">
						<Button
							variant="dark"
							disabled={createLead.isPending || !leadName}
							onClick={async () => {
								setActionError(undefined);
								try {
									await createLead.mutateAsync({
										name: leadName,
										email: leadEmail || undefined,
										source: 'onboarding',
										stage: 'new',
									});
									trackEvent('onboarding_step', { step: 'lead' });
									trackEvent('onboarding_complete');
									setStep(2);
								} catch (err) {
									setActionError(apiErrorText(err));
								}
							}}
						>
							Create lead
						</Button>
						<Button
							variant="ghost"
							onClick={() => {
								trackEvent('onboarding_step', { step: 'lead_skipped' });
								trackEvent('onboarding_complete');
								setStep(2);
							}}
						>
							Skip for now
						</Button>
					</div>
				</div>
			) : null}

			{step === 2 ? (
				<div className="space-y-4 data-panel p-5">
					<p className="font-display text-xl font-bold">You are set</p>
					<p className="text-sm text-muted">
						Next: add a client and raise a GST invoice, or open the project board.
					</p>
					<div className="flex flex-wrap gap-2">
						<Link to="/app/invoices">
							<Button variant="dark">GST invoices</Button>
						</Link>
						<Link to="/app/projects">
							<Button variant="ghost">Projects</Button>
						</Link>
						<Link to="/app">
							<Button variant="ghost">Home</Button>
						</Link>
					</div>
				</div>
			) : null}
		</div>
	);
}
