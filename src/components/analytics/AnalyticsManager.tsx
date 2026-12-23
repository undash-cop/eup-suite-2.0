import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { contentGroup, ctaName, startAnalytics, trackEvent, trackPageView } from '@/lib/analytics';

export function AnalyticsManager() {
	const location = useLocation();

	useEffect(() => {
		if (!contentGroup(location.pathname)) return;
		startAnalytics();
		trackPageView(location.pathname);
	}, [location.pathname]);

	useEffect(() => {
		const onClick = (event: MouseEvent) => {
			const target = event.target;
			if (!(target instanceof Element)) return;
			const link = target.closest('a');
			if (!link?.href) return;
			const cta = ctaName(link.href);
			if (cta) {
				trackEvent('cta_click', {
					cta,
					page_path: window.location.pathname,
				});
				return;
			}
			try {
				const url = new URL(link.href);
				if (url.origin !== window.location.origin && (url.protocol === 'http:' || url.protocol === 'https:')) {
					trackEvent('outbound_click', { link_domain: url.hostname });
				}
			} catch {
				/* ignore malformed links */
			}
		};
		document.addEventListener('click', onClick, true);
		return () => document.removeEventListener('click', onClick, true);
	}, []);

	return null;
}
