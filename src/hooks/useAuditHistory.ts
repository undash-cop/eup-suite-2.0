/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description React query hook to fetch audit history
 */

import { useQuery, UseQueryResult } from 'react-query';

import client from 'client/index';

const QUERY_KEY_AUDIT_HISTORY = 'query-audit-history';

const useAuditHistory = (entityname: string, entityid?: number): UseQueryResult<any, any> => {
	return useQuery({
		queryKey: [QUERY_KEY_AUDIT_HISTORY, entityname, entityid],
		queryFn: async () => {
			if (!entityid) {
				throw 'Entity Id absent';
			}
			const { data } = await client.AuditHistoryApi.getAuditHistory(entityid, entityname);
			return data;
		},
		enabled: !!entityname && !!entityid,
	});
};

export default useAuditHistory;
