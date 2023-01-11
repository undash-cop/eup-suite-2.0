/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Hook to get contact summary
 */

import { useQuery, UseQueryResult } from 'react-query';

import client from 'client/index';

const QUERY_KEY_CONTACT_SUMMARY = 'query-contact-summary';

const useContactSummary = (id: number, accountId?: number): UseQueryResult<any> => {
	// TODO: change return data type once it reflects in MODEL
	return useQuery({
		queryKey: [QUERY_KEY_CONTACT_SUMMARY, id, accountId],
		queryFn: async () => {
			const { data } = await client.ContactApi.getContactSummary(id, accountId);
			return data;
		},
		enabled: !!id || !!accountId,
	});
};

export { QUERY_KEY_CONTACT_SUMMARY };
export default useContactSummary;
