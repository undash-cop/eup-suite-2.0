import { useQuery, UseQueryResult, UseQueryOptions } from 'react-query';

import client from 'client/index';

export const CACHE_KEY_TEAM_ROLE = 'query-team-role';

const useTeams = (
	teamName?: string,
	options?: UseQueryOptions<AccountSetupNS.Group[]>,
): UseQueryResult<AccountSetupNS.Group[]> => {
	return useQuery<AccountSetupNS.Group[]>(
		[CACHE_KEY_TEAM_ROLE, teamName],
		async () => {
			const { data } = await client.SettingsApi.getSettings('integration', 'teams');
			return data;
		},
		options,
	);
};

export default useTeams;
