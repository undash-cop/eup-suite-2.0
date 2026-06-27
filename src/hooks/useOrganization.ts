import { useQuery, UseQueryResult } from 'react-query';
import client from 'app-ui/client/index';
import dayjs from 'utils/dayjs';
const CACHE_KEY_ORGANIZATION = 'query-organization';

const useOrganization = (): UseQueryResult<Organization> => {
	return useQuery([CACHE_KEY_ORGANIZATION], async () => {
		const { data } = await client.OrganizationApi.getOrganization();
		data.dateadded = dayjs(data.dateadded).format('DD MMM, YYYY');
		return data;
	});
};

export default useOrganization;
export { CACHE_KEY_ORGANIZATION };
