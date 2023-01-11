/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Hook to get activities by entityId
 */

import { useQuery, UseQueryResult } from 'react-query';

import api from 'client/index';

export const CACHE_KEY_ACTIVITY = 'query-activity';

const useActivitiesByEntity = (
	id?: number,
	formId?: number,
	entityId?: number,
): UseQueryResult<FormSubmissions[]> => {
	return useQuery<any>({
		queryKey: [
			CACHE_KEY_ACTIVITY,
			id,
			formId,
			entityId,
		],
		queryFn: async () => {
			if (!entityId) {
				throw 'entity id is absent';
			}

			const { data } = await api.FormSubmissionApi.getFormSubmissions(id, formId, entityId);
			return data;
		},
		enabled: !!entityId
	});
};

export default useActivitiesByEntity;
