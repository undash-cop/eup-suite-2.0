declare type AnyType = any;

declare global {
	interface Window {
		AdobeDC: any;
		LOGO: any;
		AUTH_URL: string;
		API_BASE_URL: string;
		MATOMO_API_URL: string;
		MATOMO_TOKEN_AUTH: string;
		MATOMO_SITE_ID: number;
		APP_LOGO: any;
	}
}

export {};

declare type ButtonProps = import('antd/lib/button').ButtonProps;
