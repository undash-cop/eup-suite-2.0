import { getApiBaseUrl } from 'utils/constants';

export default {
	baseURL: getApiBaseUrl(),
	headers: { 'Content-Type': 'application/json' },
	withCredentials: true,
};
