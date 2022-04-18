/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Entry point to Jeeves
 */

import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { render } from 'react-dom';

import AxiosInterceptor from 'lib/axios/AxiosInterceptor';
import lazy from 'app-ui/components/App/LazyComponent';
import { createPath } from 'app-ui/utils/generatePageRoutes';
import { getConfig } from 'utils/AuthHelper';

const App = lazy(() => import('app-ui/components/App/App'));

const rootPath = createPath('*');
AxiosInterceptor.inject(getConfig().agent);

const Entry: React.FC = () => {
	// TODO there should be default route if non matches
	return (
		<BrowserRouter>
			<Routes>
				<Route path={rootPath} element={<App />} />
			</Routes>
		</BrowserRouter>
	);
};

render(<Entry />, document.getElementById('root'));
