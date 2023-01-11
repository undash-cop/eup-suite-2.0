type TOrganization = import('client/api/Models/organization').Organization;
declare interface Organization extends TOrganization {
	id: number;
}

type TUsers = import('client/api/Models/users').Users;
declare interface Users extends TUsers {
	id: number;
	name: string | undefined;
}

type TProjects = import('client/api/Models/projects').Projects;
declare interface Projects extends TProjects {
	id: number;
}

type TScrumBoard = import('client/api/Models/scrum-board').ScrumBoard;
declare interface ScrumBoard extends TScrumBoard {
	id: number;
	members?: any;
}

type TTasks = import('client/api/Models/task').Task;
declare interface Tasks extends TTasks {
	id: number;
	attendees?: any;
	range?: [moment, moment];
}

type TContacts = import('client/api/Models/Contact').Contact;
declare interface Contact extends TContacts {
	id: number;
}

type TFormSubmissions = import('client/api/Models/form-submissions').FormSubmissions;
declare interface FormSubmissions extends TFormSubmissions {
	id: number;
}
