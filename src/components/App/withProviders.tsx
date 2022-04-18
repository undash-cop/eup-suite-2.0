/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Application providers
 */

import React from 'react';
import { Provider } from 'react-redux';
import { QueryClient, QueryClientProvider } from 'react-query';
// import { ReactQueryDevtools } from 'react-query/devtools';

import RQConfig from './../../react-query.config';
import store from 'store/index';

const withProviders = (Component: React.JSXElementConstructor<any>): React.FC<any> => {
	const queryClient = new QueryClient(RQConfig);

	const Providers: React.FC<any> = (props) => {
		return (
			<Provider store={store}>
				<QueryClientProvider client={queryClient}>
					<Component {...props} />
					{/* <ReactQueryDevtools /> */}
				</QueryClientProvider>
			</Provider>
		);
	};
	return Providers;
};

export default withProviders;
