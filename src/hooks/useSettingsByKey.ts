import { useQuery, UseQueryOptions, UseQueryResult } from 'react-query';

import client from 'client/index';
import env from 'utils/Environment';

const CHACHE_KEY_SETTING_BY_KEY = 'query-settings-by-key';

const useSettingsByKey = (key?: string, options?: UseQueryOptions<any>): UseQueryResult<any> => {
	// TODO: update any to specific value
	if (!key) {
		throw 'No path found to update the settings';
	}

	return useQuery<any>(
		[CHACHE_KEY_SETTING_BY_KEY, key],
		async () => {
			const { data } = await client.SettingsApi.getSettings(env.getEnvironment(), key);
			return data;
		},
		options,
	);
};

export default useSettingsByKey;
export { CHACHE_KEY_SETTING_BY_KEY };
