/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Hook to get activities by  activity id
 */
import _ from 'lodash';
import { useQuery, UseQueryResult } from 'react-query';

import api from 'client/index';

const QUERY_KEY_ACTIVITY = 'query-activities';

const useActivitiesById = (activityId?: number): UseQueryResult<FormSubmissions, unknown> => {
	return useQuery({
		queryKey: [QUERY_KEY_ACTIVITY, activityId],
		queryFn: async () => {
			if (!activityId) {
				throw 'id absent';
			}
			const { data } = await api.FormSubmissionApi.getFormSubmissions(activityId);
			return _.first(data);
		},
		enabled: !!activityId,
	});
};

export default useActivitiesById;
export { QUERY_KEY_ACTIVITY };
