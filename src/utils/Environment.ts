/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Environment Utils
 */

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
		return !this.isIntegration();
	};

	getEnvironment = () => {
		return this.isIntegration() ? Environment.INTEGRATION : Environment.PRODUCTION;
	};
}

const env = new Environment();
export default env;
