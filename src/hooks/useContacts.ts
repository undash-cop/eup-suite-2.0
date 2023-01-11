import { useQuery, UseQueryResult } from 'react-query';
import client from 'app-ui/client/index';
import moment from 'moment';
import _ from 'lodash';
const CACHE_KEY_CONTACTS = 'query-contacts';

const useContacts = (id?: number): UseQueryResult<Contact[]> => {
	return useQuery([CACHE_KEY_CONTACTS], async () => {
		const { data } = await client.ContactApi.getContact(id);
		return _.map(data, (contact) => {
			contact.dateadded = contact.dateadded ? moment(contact.dateadded).format('DD MMM, YYYY') : '';
			contact.dateofbirth = contact.dateofbirth ? moment(contact.dateofbirth).format('DD MMM, YYYY'): '';
			return contact;
		});
	});
};

export default useContacts;
export { CACHE_KEY_CONTACTS };
