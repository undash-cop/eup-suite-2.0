import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { analyticsAllowed, measurementId, setAnalyticsOptOut } from '@/lib/analytics';

export function AnalyticsPreference() {
	const [allowed, setAllowed] = useState(() => analyticsAllowed());
	if (!measurementId()) return null;

	return (
		<div className="flex flex-wrap gap-2">
			<Button
				variant={allowed ? 'ghost' : 'dark'}
				onClick={() => {
					setAnalyticsOptOut(false);
					setAllowed(true);
				}}
			>
				Allow analytics
			</Button>
			<Button
				variant={allowed ? 'dark' : 'ghost'}
				onClick={() => {
					setAnalyticsOptOut(true);
					setAllowed(false);
				}}
			>
				Stop analytics on this browser
			</Button>
		</div>
	);
}
