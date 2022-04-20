type TOrganization = import('client/api/Models/organization').Organization;
declare interface Organization extends TOrganization {
	id: number;
}

type TUsers = import('client/api/Models/users').Users;
declare interface Users extends TUsers {
	id: number;
}
