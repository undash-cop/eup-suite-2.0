/**
 * EUP Suite site pixel.
 *
 *   <script src="https://eup.undash-cop.com/embed/pixel.js" data-eup-site="ORG_UUID" async></script>
 *
 * Records page views and form impressions. Optional:
 *   data-api="https://fast-eup-server.undash-cop.com/api/v2"
 */
(function () {
	'use strict';

	var DEFAULT_API = 'https://fast-eup-server.undash-cop.com/api/v2';

	function pixelScript() {
		if (document.currentScript) return document.currentScript;
		var scripts = document.querySelectorAll('script[src*="pixel.js"]');
		return scripts.length ? scripts[scripts.length - 1] : null;
	}

	var script = pixelScript();
	var siteKey = script && script.getAttribute('data-eup-site');
	var api = ((script && script.getAttribute('data-api')) || DEFAULT_API).replace(/\/$/, '');
	if (!siteKey) return;

	function send(kind, formId) {
		var body = {
			site_key: siteKey,
			kind: kind,
			path: window.location.pathname || '/',
			referrer: document.referrer || null,
		};
		if (formId) body.form_id = formId;
		try {
			fetch(api + '/public/pixel', {
				method: 'POST',
				headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
				credentials: 'omit',
				body: JSON.stringify(body),
				keepalive: true,
			}).catch(function () {});
		} catch {
			/* ignore */
		}
	}

	function impress(node) {
		if (!node || node.getAttribute('data-eup-impressed') === '1') return;
		var formId = node.getAttribute('data-eup-form');
		if (!formId) return;
		node.setAttribute('data-eup-impressed', '1');
		send('form_impression', formId);
	}

	function scanForms() {
		var nodes = document.querySelectorAll('[data-eup-form]');
		for (var i = 0; i < nodes.length; i++) impress(nodes[i]);
	}

	send('page_view');
	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', scanForms);
	} else {
		scanForms();
	}

	window.EupPixel = { scanForms: scanForms, siteKey: siteKey };
})();
