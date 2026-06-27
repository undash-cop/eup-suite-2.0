import { useQuery, UseQueryResult } from 'react-query';
import client from 'app-ui/client/index';
import dayjs from 'utils/dayjs';
import _ from 'lodash';
const CACHE_KEY_TASKS = 'query-tasks';

const useTasks = (): UseQueryResult<Tasks[]> => {
	return useQuery([CACHE_KEY_TASKS], async () => {
		const { data } = await client.TaskApi.getTasks();
		return _.map(data, (d: Tasks) => {
			d.dateadded = dayjs(d.dateadded).format('DD MMM, YYYY');
			d.range = [dayjs(d?.startdate), dayjs(d?.enddate)];
			return d;
		});
	});
};

export default useTasks;
export { CACHE_KEY_TASKS };
