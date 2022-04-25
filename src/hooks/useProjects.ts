import { useQuery, UseQueryResult } from 'react-query';
import client from 'app-ui/client/index';
import moment from 'moment';
import _ from 'lodash';
const CACHE_KEY_PROJECTS = 'query-projects';

const useProjects = (): UseQueryResult<Projects[]> => {
	return useQuery([CACHE_KEY_PROJECTS], async () => {
		const { data } = await client.ProjectApi.getProjects();
		return _.map(data, (d) => {
			d.dateadded = moment(d.dateadded).format('DD MMM, YYYY');
			d.startdate = d.startdate ? moment(d.startdate).format('YYYY-MM-DD') : '';
			d.enddate = d.enddate ? moment(d.enddate).format('YYYY-MM-DD') : '';
			return d;
		});
	});
};

export default useProjects;
export { CACHE_KEY_PROJECTS };
