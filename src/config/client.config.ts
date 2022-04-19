/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Agent config
 */

import Environment from 'app-ui/utils/Environment';
import { DEFAULT_SERVER_URL } from 'app-ui/utils/constants';

export default {
	baseURL: Environment.isLocalhost() ? DEFAULT_SERVER_URL : window.location.origin,
	headers: { 'Content-Type': 'application/json' },
	withCredentials: true,
};
