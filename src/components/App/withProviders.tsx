/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Application providers
 */

import React from 'react';
import { Provider } from 'react-redux';
import { QueryClient, QueryClientProvider } from 'react-query';
import { ConfigProvider } from 'antd';
// import { ReactQueryDevtools } from 'react-query/devtools';

import RQConfig from './../../react-query.config';
import store from 'store/index';
import { antdTheme } from 'app-ui/lib/antd/theme';

const withProviders = (Component: React.JSXElementConstructor<any>): React.FC<any> => {
	const queryClient = new QueryClient(RQConfig);

	const Providers: React.FC<any> = (props) => {
		return (
			<Provider store={store}>
				<QueryClientProvider client={queryClient}>
					<ConfigProvider theme={antdTheme}>
						<Component {...props} />
					</ConfigProvider>
					{/* <ReactQueryDevtools /> */}
				</QueryClientProvider>
			</Provider>
		);
	};
	return Providers;
};

export default withProviders;
