import { useQuery, UseQueryResult } from 'react-query';
import client from 'app-ui/client/index';
import dayjs from 'utils/dayjs';
import _ from 'lodash';
const CACHE_KEY_ALL_USERS = 'query-users';

const useUsers = (): UseQueryResult<Users[]> => {
	return useQuery([CACHE_KEY_ALL_USERS], async () => {
		const { data } = await client.UsersApi.getUsers();
		return _.map(data, (user) => {
			user.dateadded = dayjs(user.dateadded).format('DD MMM, YYYY');
			user.name = `${user.firstname} ${user.lastname ? user.lastname : ''}`;
			return user;
		});
	});
};

export default useUsers;
export { CACHE_KEY_ALL_USERS };
