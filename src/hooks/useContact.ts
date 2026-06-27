import { useQuery, UseQueryResult } from 'react-query';
import client from 'app-ui/client/index';
import dayjs from 'utils/dayjs';
import _ from 'lodash';
const CACHE_KEY_CONTACT = 'query-contact';

const useContact = (id: number): UseQueryResult<Contact> => {
	return useQuery([CACHE_KEY_CONTACT], async () => {
		const { data } = await client.ContactApi.getContact(id);
		return _.first(_.map(data, (contact) => {
			contact.dateadded = contact.dateadded ? dayjs(contact.dateadded).format('DD MMM, YYYY') : '';
			contact.dateofbirth = contact.dateofbirth ? dayjs(contact.dateofbirth).format('DD MMM, YYYY'): '';
			return contact;
		}));
	});
};

export default useContact;
export { CACHE_KEY_CONTACT };
