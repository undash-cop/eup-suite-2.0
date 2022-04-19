import { useQuery, UseQueryResult } from 'react-query';

import client from 'app-ui/client/index';
const CACHE_KEY_ORGANIZATION = 'query-organization';

const useOrganization = (): UseQueryResult<Organization> => {
	return useQuery([CACHE_KEY_ORGANIZATION], async () => {
		console.log(client.OrganizationApi);
		const { data } = await client.OrganizationApi.getOrganization();
		return data;
	});
};

export default useOrganization;
export { CACHE_KEY_ORGANIZATION };
