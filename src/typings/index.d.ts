declare type AnyType = any;

declare global {
	interface Window {
		AdobeDC: any;
		LOGO: any;
		APP_URL?: string;
		AUTH_URL: string;
		API_BASE_URL: string;
		MATOMO_API_URL: string;
		MATOMO_TOKEN_AUTH: string;
		MATOMO_SITE_ID: number;
		APP_LOGO: any;
		basePath: string;
	}
}

export {};

declare type ButtonProps = import('antd/es/button').ButtonProps;
