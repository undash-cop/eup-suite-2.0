const steps = [
	{
		title: 'Create a Meta app',
		body: 'Open the Meta App Dashboard, create an app, and choose the Connect with customers through WhatsApp use case. Attach the company business portfolio.',
	},
	{
		title: 'Open API Setup',
		body: 'In the app, start WhatsApp API Setup and connect a WhatsApp Business account. Copy the Phone number ID shown for the From number. That id is not the phone number itself, and it is not the Messaging account ID.',
	},
	{
		title: 'Make a lasting access token',
		body: 'The Generate access token button on API Setup creates a temporary token. For EUP, open Business settings → System users, add a system user, and assign the app and the WhatsApp account with full control. Generate a token with business_management, whatsapp_business_messaging, and whatsapp_business_management. Meta shows the token once.',
	},
	{
		title: 'Save both values in EUP',
		body: 'In Settings → Connect, paste the Phone number ID and the system user token, then save. The token is not shown again.',
	},
	{
		title: 'Use a template outside the chat window',
		body: 'A text message works only for 24 hours after the customer last wrote. Save approved reminder templates, and a follow-up template whose body is {{1}}, in Settings, Connect. EUP uses those templates when the chat window is closed. Turn on automatic reminder sending if due reminders should go out without opening Home.',
	},
];

export function WhatsAppSetupGuide({ compact = false }: { compact?: boolean }) {
	return (
		<div className={compact ? 'space-y-3' : 'space-y-4'}>
			<ol className="space-y-3">
				{steps.map((step, index) => (
					<li key={step.title} className="text-sm">
						<p className="font-semibold text-ink">
							{index + 1}. {step.title}
						</p>
						<p className="mt-1 text-muted">{step.body}</p>
					</li>
				))}
			</ol>
			<p className="text-xs text-muted">
				Meta’s current steps are in the{' '}
				<a
					href="https://developers.facebook.com/docs/whatsapp/cloud-api/get-started"
					target="_blank"
					rel="noreferrer"
					className="font-semibold text-teal-deep underline"
				>
					WhatsApp Cloud API get started guide
				</a>
				. During testing, add the recipient number in API Setup before sending.
			</p>
		</div>
	);
}
