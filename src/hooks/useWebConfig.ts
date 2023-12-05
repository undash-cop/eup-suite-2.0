import { useQuery, UseQueryResult } from 'react-query';
import client from 'app-ui/client/index';
// import moment from 'moment';
import _ from 'lodash';
import env from 'app-ui/utils/Environment';
const CACHE_KEY_WEB_CONFIG = 'query-web-config';

const useWebConfig = (): UseQueryResult<any> => {
	return useQuery([CACHE_KEY_WEB_CONFIG], async () => {
		const { data: organization }: any = await client.OrganizationApi.getOrganization();
		let { data } = await client.WebApi.getWeb(env.getEnvironment(), organization?.id);
		// _.setWith(data, 'organization', organization, Object);
		// return _.map(data, (forms) => {
		// 	forms.dateadded = forms.dateadded ? moment(forms.dateadded).format('DD MMM, YYYY') : '';
		// 	forms.lastupdated = forms.lastupdated ? moment(forms.lastupdated).format('DD MMM, YYYY') : '';
		// 	forms.fields = _.map(forms.fields, (field: any, key) => {
		// 		return { name: key, ...field };
		// 	});
		// 	return forms;
		// });
		return data;
	});
};

export default useWebConfig;
export { CACHE_KEY_WEB_CONFIG };
