/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Fetch Accounts by contact
 */

import { useQuery, UseQueryOptions, UseQueryResult } from 'react-query';

import api from 'client/index';
import { Company } from 'app-ui/client/api';

const CACHE_KEY_ACCOUNTS_BY_CONTACT = 'query-accounts-by-contact';

export interface IContactAccountRelation {
	company: Company;
	present: boolean;
	id: number;
	name: string;
	contactid: number;
	jobtitle: string;
	enddate: string | null;
	startdate: string | null;
	workemail: string;
	workphone: string | null;
	supervisor: Contact;
}

const useAccountsByContact = (
	contact?: number,
	options?: UseQueryOptions<IContactAccountRelation[], any>,
): UseQueryResult<IContactAccountRelation[], any> => {
	return useQuery<IContactAccountRelation[], any>({
		queryKey: [CACHE_KEY_ACCOUNTS_BY_CONTACT, contact],
		queryFn: async () => {
			if (!contact) {
				throw '';
			}
			const { data } = await api.CompanyContactApi.getCompaniesByContact(contact);
			return data;
		},
		enabled: !!contact,
		...options,
	});
};

export { CACHE_KEY_ACCOUNTS_BY_CONTACT };
export default useAccountsByContact;
