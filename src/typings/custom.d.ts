/**
 * to import svg files in ts files without any warnings
 * source : https://webpack.js.org/guides/typescript/#importing-other-documents
 */
declare module '*.svg' {
	const content: any;
	export default content;
}

declare interface ITrackerHOC {
	trackTabChange: (name: string) => void;
	trackEvent: (record: Record<string, any>) => void;
	trackPageView: (params: any) => void;
	pushInstruction: (param: string) => void;
}
