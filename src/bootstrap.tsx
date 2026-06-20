/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description React bootstrap (loaded after OAuth redirect guard)
 */

import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { createRoot } from 'react-dom/client';

import App from 'app-ui/components/App/App';
import lazy from 'app-ui/components/App/LazyComponent';
import { createPath } from 'app-ui/utils/generatePageRoutes';

const AppSite = lazy(() => import('app-ui/components/Website/AppSite'));

const rootPath = createPath('*');

const Entry: React.FC = () => {
	return (
		<BrowserRouter>
			<Routes>
				<Route path={rootPath} element={<AppSite />} />
				<Route path={'ui/*'} element={<App />} />
			</Routes>
		</BrowserRouter>
	);
};

const container = document.getElementById('root');
if (container) {
	createRoot(container).render(<Entry />);
}
