/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Environment Utils
 */

import { isProductionHost } from 'utils/constants';

class Environment {
	static INTEGRATION = 'integration';
	static PRODUCTION = 'production';
	static LOCALHOST = 'localhost';

	isLocalhost = () => {
		const hostname = window.location.hostname;
		return hostname === Environment.LOCALHOST;
	};

	isIntegration = () => {
		const hostname = window.location.hostname;
		return hostname === Environment.LOCALHOST || hostname.split('.').pop() === 'tech';
	};

	isProduction = () => {
		const hostname = window.location.hostname;
		return isProductionHost(hostname);
	};

	getEnvironment = () => {
		return this.isIntegration() ? Environment.INTEGRATION : Environment.PRODUCTION;
	};
}

const env = new Environment();
export default env;
