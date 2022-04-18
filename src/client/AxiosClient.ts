/**
 * @author Harish.R <harish.r@314ecorp.com>
 * @description Axios Instance creator and api creator
 */

import axios, { AxiosInstance, AxiosRequestConfig } from 'axios';
import { DocumentApi } from './api';

/**
 * interface to contain open-api's
 *
 * @interface IApi
 */
interface IApi {
	documentApi: DocumentApi;
}

/**
 * Class to create instance and api instances
 */
abstract class AxiosClient {
	private static instance: AxiosInstance;
	private static api: IApi;

	/**
	 * method to get instance of axios
	 *
	 * @returns {AxiosInstance} returns axions instance if created else creates new instance and returns
	 */
	public getAxiosInstance = (): AxiosInstance => {
		if (!AxiosClient.instance) {
			// If request made before Interceptor got injected, Use Full URL to make request
			return axios.create({
				headers: { Pragma: 'no-cache' },
			});
		}
		return AxiosClient.instance;
	};

	/**
	 * method to get instance of open-api's
	 *
	 * @example
	 * const api = { salesMetricsApi: SalesMetricsApi }
	 * const response = await api.salesMetricsApi.getRevenueForecastApiV1GetRevenueForecastGet(startDate, endDate);
	 * @returns {IApi}
	 */
	public getApi = (): IApi => {
		if (!AxiosClient.api) {
			axios.create({
				headers: { Pragma: 'no-cache' },
			});
			return AxiosClient.api;
		}
		return AxiosClient.api;
	};

	/**
	 * method to create instance for axios and open api's
	 *
	 * @param config
	 * @protected
	 */
	protected create = (config: AxiosRequestConfig): void => {
		AxiosClient.instance = axios.create({ ...config, headers: { ...config.headers, Pragme: 'no-cache' } });
		AxiosClient.api = {
			documentApi: new DocumentApi(undefined, config.baseURL, AxiosClient.instance),
		};
	};

	/**
	 * method add interceptors to axions instance
	 *
	 * @protected
	 * @param {IAxiosInterceptors | undefined} interceptors
	 */
	protected addInterceptors = (interceptors: any | undefined): void => {
		if (interceptors) {
			AxiosClient.instance.interceptors.request.use(interceptors.request, interceptors.reject);
			AxiosClient.instance.interceptors.response.use(interceptors.response, interceptors.reject);
		}
	};
}

export default AxiosClient;
