import { useQuery, UseQueryResult } from 'react-query';

import client from 'client/index';

export const CACHE_KEY_GROUPS = 'query-groups';

const useGroups = (): UseQueryResult<AccountSetupNS.Group[]> => {
	return useQuery(['query-groups'], async () => {
		const { data } = await client.SettingsApi.getSettings('integration', 'teams');
		return data;
	});
};

export default useGroups;
