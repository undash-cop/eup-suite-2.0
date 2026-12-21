/**
 * EUP Suite website form plugin.
 *
 * Iframe (default, isolated styles):
 *   <div data-eup-form="FORM_UUID"></div>
 *   <script src="https://eup.undash-cop.com/embed/form.js" async></script>
 *
 * Inline (renders fields on the client site, posts to the public API):
 *   <div data-eup-form="FORM_UUID" data-eup-mode="inline"></div>
 *   <script src="https://eup.undash-cop.com/embed/form.js" async></script>
 *
 * Optional:
 *   data-height="520"
 *   data-origin="https://eup.undash-cop.com"
 *   data-api="https://fast-eup-server.undash-cop.com/api/v2"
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

	function watermark() {
		var foot = document.createElement('p');
		foot.style.cssText =
			'margin:12px 0 0;max-width:28rem;font:12px/1.4 system-ui,sans-serif;color:#6b7280;text-align:center;';
		foot.innerHTML =
			'Powered by <a href="' +
			DEFAULT_ORIGIN +
			'" target="_blank" rel="noopener noreferrer" style="color:#0f766e;text-decoration:none;font-weight:600;">EUP Suite</a>';
		return foot;
	}

	function mountIframe(node, formId, origin) {
		var height = node.getAttribute('data-height') || '560';
		var iframe = document.createElement('iframe');
		iframe.src = origin.replace(/\/$/, '') + '/f/' + encodeURIComponent(formId) + '?embed=1';
		iframe.title = 'EUP Suite form';
		iframe.loading = 'lazy';
		iframe.style.cssText =
			'width:100%;max-width:100%;height:' +
			height +
			'px;border:0;border-radius:12px;display:block;background:transparent;';
		iframe.setAttribute('referrerpolicy', 'no-referrer-when-downgrade');
		node.appendChild(iframe);
	}

	function fieldInput(field) {
		var required = field.required ? ' required' : '';
		var name = String(field.key || '').replace(/"/g, '');
		var type = field.type || 'text';
		if (type === 'textarea') {
			return '<textarea name="' + name + '"' + required + ' rows="4" style="width:100%;padding:8px;border:1px solid #d1d5db;border-radius:8px;"></textarea>';
		}
		if (type === 'select') {
			var opts = (field.options || [])
				.map(function (opt) {
					return '<option value="' + String(opt).replace(/"/g, '') + '">' + String(opt) + '</option>';
				})
				.join('');
			return (
				'<select name="' +
				name +
				'"' +
				required +
				' style="width:100%;padding:8px;border:1px solid #d1d5db;border-radius:8px;"><option value="">Select…</option>' +
				opts +
				'</select>'
			);
		}
		return (
			'<input name="' +
			name +
			'" type="' +
			type +
			'"' +
			required +
			' style="width:100%;padding:8px;border:1px solid #d1d5db;border-radius:8px;" />'
		);
	}

	function mountInline(node, formId) {
		var api = apiRoot(node);
		node.innerHTML = '<p style="font:14px system-ui,sans-serif;color:#6b7280;">Loading form…</p>';
		fetch(api + '/public/forms/' + encodeURIComponent(formId), {
			headers: { Accept: 'application/json' },
			credentials: 'omit',
		})
			.then(function (res) {
				return res.json().then(function (body) {
					if (!res.ok) throw new Error('unavailable');
					return body && body.data ? body.data : body;
				});
			})
			.then(function (form) {
				var fields = form.fields && form.fields.length ? form.fields : [];
				var html =
					'<form data-eup-inline="1" style="font:14px/1.4 system-ui,sans-serif;max-width:28rem;">';
				if (form.org_logo_url) {
					html +=
						'<img src="' +
						String(form.org_logo_url).replace(/"/g, '') +
						'" alt="" style="max-height:40px;margin-bottom:8px;" />';
				}
				if (form.org_name) {
					html +=
						'<p style="margin:0 0 4px;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#0f766e;">' +
						String(form.org_name) +
						'</p>';
				}
				html += '<h2 style="margin:0 0 12px;font-size:1.25rem;">' + String(form.title || 'Form') + '</h2>';
				html +=
					'<input type="text" name="_hp" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;height:0;width:0;opacity:0;" />';
				fields.forEach(function (field) {
					html +=
						'<label style="display:block;margin:0 0 10px;"><span style="display:block;margin-bottom:4px;font-weight:600;">' +
						String(field.label || field.key) +
						(field.required ? ' *' : '') +
						'</span>' +
						fieldInput(field) +
						'</label>';
				});
				html +=
					'<p data-eup-error style="display:none;color:#b91c1c;margin:8px 0;"></p>' +
					'<button type="submit" style="width:100%;padding:10px 12px;border:0;border-radius:999px;background:#0b1f24;color:#fff;font-weight:600;cursor:pointer;">Submit</button>' +
					'</form>';
				node.innerHTML = '';
				var wrap = document.createElement('div');
				wrap.style.maxWidth = '28rem';
				wrap.innerHTML = html;
				wrap.appendChild(watermark());
				node.appendChild(wrap);
				var formEl = wrap.querySelector('form');
				formEl.addEventListener('submit', function (ev) {
					ev.preventDefault();
					var payload = { _hp: '' };
					fields.forEach(function (field) {
						var el = formEl.elements.namedItem(field.key);
						payload[field.key] = el && 'value' in el ? el.value : '';
					});
					var err = node.querySelector('[data-eup-error]');
					fetch(api + '/public/forms/' + encodeURIComponent(formId) + '/submit', {
						method: 'POST',
						headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
						credentials: 'omit',
						body: JSON.stringify({ payload: payload }),
					})
						.then(function (res) {
							return res.json().then(function (body) {
								if (!res.ok || (body && body.status === 'Failed')) {
									throw new Error((body && (body.error || body.detail)) || 'Submit failed');
								}
							});
						})
						.then(function () {
							node.innerHTML = '';
							var doneWrap = document.createElement('div');
							doneWrap.style.maxWidth = '28rem';
							doneWrap.innerHTML =
								'<p style="font:14px system-ui,sans-serif;">Thanks — we received your details.</p>';
							doneWrap.appendChild(watermark());
							node.appendChild(doneWrap);
						})
						.catch(function (e) {
							if (err) {
								err.style.display = 'block';
								err.textContent = e && e.message ? e.message : 'Submit failed';
							}
						});
				});
			})
			.catch(function () {
				node.innerHTML =
					'<p style="font:14px system-ui,sans-serif;color:#6b7280;">This form is unavailable.</p>';
			});
	}

	function trackImpression(node, formId, api, siteKey) {
		if (!siteKey || node.getAttribute('data-eup-impressed') === '1') return;
		node.setAttribute('data-eup-impressed', '1');
		fetch(api + '/public/pixel', {
			method: 'POST',
			headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
			credentials: 'omit',
			body: JSON.stringify({
				site_key: siteKey,
				kind: 'form_impression',
				form_id: formId,
				path: window.location.pathname || '/',
				referrer: document.referrer || null,
			}),
			keepalive: true,
		}).catch(function () {});
	}

	function mount(node) {
		if (node.getAttribute('data-eup-mounted') === '1') return;
		var formId = node.getAttribute('data-eup-form');
		if (!formId) return;
		var origin = node.getAttribute('data-origin') || defaultOrigin;
		var api = apiRoot(node);
		var mode = (node.getAttribute('data-eup-mode') || 'iframe').toLowerCase();
		if (mode === 'inline') mountInline(node, formId);
		else mountIframe(node, formId, origin);
		node.setAttribute('data-eup-mounted', '1');
		fetch(api + '/public/forms/' + encodeURIComponent(formId), {
			headers: { Accept: 'application/json' },
			credentials: 'omit',
		})
			.then(function (res) {
				return res.json().then(function (body) {
					return body && body.data ? body.data : body;
				});
			})
			.then(function (form) {
				if (form && form.org_id) trackImpression(node, formId, api, form.org_id);
			})
			.catch(function () {});
	}

	function scan() {
		var nodes = document.querySelectorAll('[data-eup-form]');
		for (var i = 0; i < nodes.length; i++) mount(nodes[i]);
	}

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', scan);
	} else {
		scan();
	}

	window.EupFormEmbed = { scan: scan };
})();
