/**
 * EUP Suite careers plugin.
 *
 * Careers list (iframe):
 *   <div data-eup-careers="ORG_UUID"></div>
 *   <script src="https://eup.undash-cop.com/embed/careers.js" async></script>
 *
 * One role:
 *   <div data-eup-careers="ORG_UUID" data-eup-job="JOB_UUID"></div>
 *
 * Inline apply form on the client site:
 *   <div data-eup-careers="ORG_UUID" data-eup-job="JOB_UUID" data-eup-mode="inline"></div>
 */
(function () {
	'use strict';

	var DEFAULT_ORIGIN = 'https://eup.undash-cop.com';
	var DEFAULT_API = 'https://fast-eup-server.undash-cop.com/api/v2';

	function scriptOrigin() {
		var el = document.currentScript;
		if (el && el.src) {
			try {
				return new URL(el.src).origin;
			} catch {
				/* ignore */
			}
		}
		return DEFAULT_ORIGIN;
	}

	var defaultOrigin = scriptOrigin();

	function apiRoot(node) {
		return (node.getAttribute('data-api') || DEFAULT_API).replace(/\/$/, '');
	}

	function mountIframe(node, origin, orgId, jobId) {
		var height = node.getAttribute('data-height') || '720';
		var iframe = document.createElement('iframe');
		var path = '/careers/' + encodeURIComponent(orgId);
		if (jobId) path += '/' + encodeURIComponent(jobId);
		iframe.src = origin.replace(/\/$/, '') + path + '?embed=1';
		iframe.title = 'Careers';
		iframe.loading = 'lazy';
		iframe.style.cssText =
			'width:100%;max-width:100%;height:' +
			height +
			'px;border:0;border-radius:12px;display:block;background:transparent;';
		node.appendChild(iframe);
	}

	function mountInline(node, orgId, jobId) {
		var api = apiRoot(node);
		node.textContent = 'Loading role…';
		fetch(api + '/public/careers/' + encodeURIComponent(orgId) + '/jobs/' + encodeURIComponent(jobId), {
			headers: { Accept: 'application/json' },
			credentials: 'omit',
		})
			.then(function (res) {
				return res.json().then(function (body) {
					if (!res.ok) throw new Error('unavailable');
					return body && body.data ? body.data : body;
				});
			})
			.then(function (job) {
				var form = document.createElement('form');
				form.style.cssText = 'font:14px/1.4 system-ui,sans-serif;max-width:28rem;';
				form.innerHTML =
					'<h2 style="margin:0 0 8px;font-size:1.25rem;"></h2>' +
					'<p data-eup-desc style="color:#4b5563;"></p>' +
					'<label>Name<input name="name" required style="display:block;width:100%;margin:4px 0 10px;padding:8px;" /></label>' +
					'<label>Email<input name="email" type="email" required style="display:block;width:100%;margin:4px 0 10px;padding:8px;" /></label>' +
					'<label>Phone<input name="phone" style="display:block;width:100%;margin:4px 0 10px;padding:8px;" /></label>' +
					'<label>Note<textarea name="note" rows="3" style="display:block;width:100%;margin:4px 0 10px;padding:8px;"></textarea></label>' +
					'<label>Portfolio or LinkedIn<input name="portfolio_url" type="url" style="display:block;width:100%;margin:4px 0 10px;padding:8px;" /></label>' +
					'<label>Resume<input name="resume" type="file" required accept=".pdf,.doc,.docx" style="display:block;margin:4px 0 10px;" /></label>' +
					'<label style="display:flex;gap:8px;align-items:flex-start;margin:8px 0;"><input name="consent" type="checkbox" required /> <span>I agree that this company may keep this application and resume for hiring.</span></label>' +
					'<input name="_hp" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;height:0;width:0;" />' +
					'<p data-eup-error style="display:none;color:#b91c1c;"></p>' +
					'<button type="submit" style="width:100%;padding:10px;border:0;border-radius:999px;background:#0b1f24;color:#fff;font-weight:600;">Send application</button>';
				form.querySelector('h2').textContent = job.title || 'Apply';
				form.querySelector('[data-eup-desc]').textContent = job.description || '';
				node.textContent = '';
				node.appendChild(form);
				form.addEventListener('submit', function (event) {
					event.preventDefault();
					var body = new FormData(form);
					if (!form.consent.checked) body.set('consent', '');
					else body.set('consent', 'true');
					var err = form.querySelector('[data-eup-error]');
					fetch(
						api +
							'/public/careers/' +
							encodeURIComponent(orgId) +
							'/jobs/' +
							encodeURIComponent(jobId) +
							'/apply',
						{ method: 'POST', body: body, credentials: 'omit' },
					)
						.then(function (res) {
							return res.json().then(function (payload) {
								if (!res.ok) {
									var detail = payload && (payload.error || payload.detail);
									throw new Error(typeof detail === 'string' ? detail : 'Could not send');
								}
							});
						})
						.then(function () {
							node.textContent = 'Thanks — we received your application.';
						})
						.catch(function (error) {
							err.style.display = 'block';
							err.textContent = error.message || 'Could not send';
						});
				});
			})
			.catch(function () {
				node.textContent = 'This opening is not published.';
			});
	}

	function boot() {
		var nodes = document.querySelectorAll('[data-eup-careers]');
		for (var i = 0; i < nodes.length; i += 1) {
			var node = nodes[i];
			var orgId = node.getAttribute('data-eup-careers');
			var jobId = node.getAttribute('data-eup-job');
			if (!orgId) continue;
			var origin = node.getAttribute('data-origin') || defaultOrigin;
			if (node.getAttribute('data-eup-mode') === 'inline' && jobId) mountInline(node, orgId, jobId);
			else mountIframe(node, origin, orgId, jobId);
		}
	}

	if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
	else boot();
})();
