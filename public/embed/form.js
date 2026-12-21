/**
 * EUP Suite website form plugin.
 *
 * Usage (iframe — works on any site):
 *   <div data-eup-form="FORM_UUID"></div>
 *   <script src="https://eup.undash-cop.com/embed/form.js" async></script>
 *
 * Optional attributes on the host div:
 *   data-height="520"   iframe height in px (default 520)
 *   data-origin="https://eup.undash-cop.com"  override app origin
 */
(function () {
	'use strict';

	function scriptOrigin() {
		var el = document.currentScript;
		if (el && el.src) {
			try {
				return new URL(el.src).origin;
			} catch {
				/* ignore */
			}
		}
		return 'https://eup.undash-cop.com';
	}

	var defaultOrigin = scriptOrigin();

	function mount(node) {
		if (node.getAttribute('data-eup-mounted') === '1') return;
		var formId = node.getAttribute('data-eup-form');
		if (!formId) return;
		var origin = node.getAttribute('data-origin') || defaultOrigin;
		var height = node.getAttribute('data-height') || '520';
		var iframe = document.createElement('iframe');
		iframe.src = origin.replace(/\/$/, '') + '/f/' + encodeURIComponent(formId) + '?embed=1';
		iframe.title = 'EUP Suite form';
		iframe.loading = 'lazy';
		iframe.style.cssText =
			'width:100%;max-width:100%;height:' +
			height +
			'px;border:0;border-radius:12px;display:block;background:transparent;';
		iframe.setAttribute('referrerpolicy', 'no-referrer-when-downgrade');
		iframe.setAttribute('allow', 'clipboard-write');
		node.appendChild(iframe);
		node.setAttribute('data-eup-mounted', '1');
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
