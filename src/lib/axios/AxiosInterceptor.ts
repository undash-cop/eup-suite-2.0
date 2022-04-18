/**
 * @author Harish.R <harish.r@undash-cop.com>
 * @description Interceptors for axios client
 * @summary creates interceptors and instance of AxiosInterceptor
 * @exports instance of AxiosInterceptor
 */

import setWith from 'lodash/setWith';

import AxiosClient from '../../client/AxiosClient';

import authHelper from 'utils/AuthHelper';

/**
 * class to create interceptors
 *
 * @class AxiosInterceptor
 * @augments AxiosClient
 */
class AxiosInterceptor extends AxiosClient {
	/**
	 * interceptor to handle request
	 *
	 * @static
	 * @param {IAxiosRequestConfig} config - configuration for api request
	 *
	 * 	else rejects the request
	 * @returns {Promise<IAxiosRequestConfig>}
	 */
	static requestInterceptor = async (config: IAxiosRequestConfig): Promise<any> => {
		const token = await authHelper.getToken();
		if (token) {
			return setWith(config, 'headers.Authorization', `Bearer ${token}`, Object);
		} else {
			return config;
		}
	};

	/**
	 * interceptor to handle request response
	 *
	 * @param response
	 * @static
	 * @returns response.data
	 */
	static responseInterceptor = (response: IAxiosResponse) => {
		// According to default config
		// Response interceptor will only be called b/w status code >=200 to < 300
		return response.data;
	};

	/**
	 * interceptor to handle request rejections
	 *
	 * handle erros based on error status code
	 *
	 * @param error
	 */
	static reject = (error: IAxiosError): Promise<never> => {
		if (error.response) {
			switch (error.response.status) {
				case 314:
					location.href = '/rapi/logout';
					return Promise.reject(error);
				case 400:
					console.error('Bad Request');
					return Promise.reject(error);
				case 401:
					console.error('UnAuthrized');
					return Promise.reject(error);
				case 403:
					console.error('Forbidden');
					return Promise.reject(error);
				case 404:
					return Promise.reject(error);
			}
			console.error(error.response.status);
		}
		return Promise.reject(error);
	};

	/**
	 * function to inject interceptors to axios client
	 *
	 * adds request, response and reject interceptors to axios client
	 *
	 * @param config
	 */
	inject = (config: IAxiosRequestConfig) => {
		this.create(config);
		this.addInterceptors({
			request: AxiosInterceptor.requestInterceptor,
			response: AxiosInterceptor.responseInterceptor,
			reject: AxiosInterceptor.reject,
		});
	};
}

/**
 * instance of AxiosInterceptor
 *
 * @instance
 */
const axiosInterceptor = new AxiosInterceptor();
export default axiosInterceptor;
