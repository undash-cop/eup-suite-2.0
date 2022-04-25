/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Agent config
 */

import { DEFAULT_SERVER_URL } from 'app-ui/utils/constants';

export default {
	baseURL: DEFAULT_SERVER_URL,
	headers: { 'Content-Type': 'application/json' },
	withCredentials: true,
};
