const TOKEN_PATH = '/protocol/openid-connect/token';

let lastTokenError: string | null = null;
let installed = false;

type XHRWithUrl = XMLHttpRequest & { _kcRequestUrl?: string };

export const getLastKeycloakTokenError = (): string | null => lastTokenError;

export const installKeycloakTokenDiagnostics = (): (() => void) => {
	if (installed || typeof window === 'undefined') {
		return () => undefined;
	}

	installed = true;
	const originalOpen = XMLHttpRequest.prototype.open;
	const originalSend = XMLHttpRequest.prototype.send;

	XMLHttpRequest.prototype.open = function (
		this: XHRWithUrl,
		method: string,
		url: string | URL,
		async?: boolean,
		username?: string | null,
		password?: string | null,
	) {
		this._kcRequestUrl = String(url);
		return originalOpen.call(this, method, url, async ?? true, username, password);
	};

	XMLHttpRequest.prototype.send = function (
		this: XHRWithUrl,
		body?: Document | XMLHttpRequestBodyInit | null,
	) {
		if (this._kcRequestUrl?.includes(TOKEN_PATH)) {
			this.addEventListener('readystatechange', () => {
				if (this.readyState === XMLHttpRequest.DONE && this.status !== 200) {
					lastTokenError = this.responseText || `HTTP ${this.status}`;
				}
			});
		}
		return originalSend.call(this, body);
	};

	return () => {
		XMLHttpRequest.prototype.open = originalOpen;
		XMLHttpRequest.prototype.send = originalSend;
		installed = false;
	};
};
