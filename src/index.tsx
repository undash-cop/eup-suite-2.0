/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Entry point to EUP Suite
 */

import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { render } from 'react-dom';

import lazy from 'app-ui/components/App/LazyComponent';
import { createPath } from 'app-ui/utils/generatePageRoutes';

const App = lazy(() => import('app-ui/components/App/App'));
const AppSite = lazy(() => import('app-ui/components/Website/AppSite'));

const rootPath = createPath('*');

const Entry: React.FC = () => {
	// TODO there should be default route if non matches
	return (
		<BrowserRouter>
			<Routes>
				<Route path={rootPath} element={<AppSite />} />
				<Route path={'ui/*'} element={<App />} />
			</Routes>
		</BrowserRouter>
	);
};

render(<Entry />, document.getElementById('root'));
