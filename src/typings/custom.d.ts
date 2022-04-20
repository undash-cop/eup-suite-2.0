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

declare interface User {
	id?: number;
	email: string;
	firstName?: string;
	lastName?: string;
	name?: string;
	attributes?: Record<string, any>;
	roles?: string[];
	groups?: string[];
	enabled?: boolean;
}

declare namespace AccountSetupNS {
	interface IMemberFormData {
		firstName: string;
		email: string;
		lastName: string;
	}
	interface Group {
		id: number;
		name: string;
		path: string;
		attributes: Record<string, any>;
		realmRoles: string[];
		clientRoles: Record<string, any>;
		subGroups: Group;
	}
	interface IUserFormData {
		firstName: string;
		lastName: string;
		email: string;
		team: string[];
	}
}
