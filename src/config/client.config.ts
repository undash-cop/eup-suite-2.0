/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Agent config
 */
import Environment from 'utils/Environment';
import { DEFAULT_SERVER_URL } from 'utils/constants';

export default {
	baseURL: Environment.isLocalhost() ? 'http://localhost:9000' : DEFAULT_SERVER_URL,
	headers: { 'Content-Type': 'application/json' },
	withCredentials: true,
};
