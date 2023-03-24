import { useQuery, UseQueryResult } from 'react-query';
import client from 'app-ui/client/index';
import moment from 'moment';
import _ from 'lodash';
const CACHE_KEY_FORMS = 'query-forms';

const useForms = (): UseQueryResult<Forms[]> => {
	return useQuery([CACHE_KEY_FORMS], async () => {
		const { data } = await client.FormsApi.getForm();
		return _.map(data, (forms) => {
			forms.dateadded = forms.dateadded ? moment(forms.dateadded).format('DD MMM, YYYY') : '';
			forms.lastupdated = forms.lastupdated ? moment(forms.lastupdated).format('DD MMM, YYYY') : '';
			forms.fields = _.map(forms.fields, (field: any, key) => {
				return { name: key, ...field };
			});
			return forms;
		});
	});
};

export default useForms;
export { CACHE_KEY_FORMS };
