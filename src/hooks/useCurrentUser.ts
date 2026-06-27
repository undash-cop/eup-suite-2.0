import { useQuery, UseQueryResult } from 'react-query';
import client from 'app-ui/client/index';
import dayjs from 'utils/dayjs';
const CACHE_KEY_CURRENT_USER = 'query-current-user';

const useCurrentUser = (): UseQueryResult<Users> => {
	return useQuery([CACHE_KEY_CURRENT_USER], async () => {
		const { data } = await client.UsersApi.getCurrentUser();
		data.dateadded = dayjs(data.dateadded).format('DD MMM, YYYY');
		return data;
	});
};

export default useCurrentUser;
export { CACHE_KEY_CURRENT_USER };
