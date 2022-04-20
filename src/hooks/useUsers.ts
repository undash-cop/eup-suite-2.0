import { useQuery, UseQueryResult } from 'react-query';
import client from 'app-ui/client/index';
import moment from 'moment';
const CACHE_KEY_ALL_USERS = 'query-users';

const useUsers = (): UseQueryResult<Users[]> => {
	return useQuery([CACHE_KEY_ALL_USERS], async () => {
		const { data } = await client.UsersApi.getUsers();
		data.dateadded = moment(data.dateadded).format('DD MMM, YYYY');
		return data;
	});
};

export default useUsers;
export { CACHE_KEY_ALL_USERS };
