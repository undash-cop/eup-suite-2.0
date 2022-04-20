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

declare namespace ManageFieldsNS {
	interface IFormData {
		displayname: string;
		description?: string;
		widgetType: string;
		values?: string[];
		default?: string | string[];
		isRequired: boolean;
		datatype: string;
		listtype?: string;
	}
	interface EntityDefinition {
		id: string;
		entityname: string;
		field: string;
		issystem: boolean;
		displayname: string;
		default?: string | string[];
		datatype: string;
		isrequired: boolean;
		widgettype: string;
		listtype?: string;
		values?: string[];
		enabled: boolean;
		isNew?: boolean;
		sortindex?: number;
		readonly?: boolean;
	}
	interface IEntity {
		defaultname: string;
		displayname: string;
		key: string;
	}
	interface IEntityFormData {
		entityName: string;
	}
	interface IActivity {
		key: string;
		name: string;
		countasinteraction: boolean;
		locked: boolean;
	}
	interface IActivityFormData {
		name: string;
	}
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
