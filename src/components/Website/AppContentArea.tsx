import React, { lazy } from 'react';
import _ from 'lodash';
import { Layout, Spin } from 'antd';
import { Routes, Route } from 'react-router-dom';
import { createSelector } from 'reselect';

import ErrorPage from 'components/ErrorBoundary/ErrorPage';
import ErrorBoundary from 'components/ErrorBoundary';
import Provider from 'app-ui/lib/personalization/Provider';


const accessableFeatures: any[] = [
	{
		'key': 'home',
		'component': 'Home',
		'url': '/',
		'title': 'Home',
		'visible': true
	},
	{
		'key': 'about',
		'component': 'AboutUs',
		'url': '/about',
		'title': 'About Us',
		'visible': true
	},
	{
		'key': 'contact',
		'component': 'ContactUs',
		'url': '/contact',
		'title': 'Contact Us',
		'visible': true
	},
	{
		'key': 'News',
		'component': 'WebNews',
		'url': '/news',
		'title': 'News',
		'visible': true
	},
	{
		'key': 'work-single',
		'component': 'WorkSingle',
		'url': '/work-single',
		'title': 'Work Single',
		'visible': true
	},
	{
		'key': 'products',
		'component': 'Products',
		'url': '/products',
		'title': 'Products',
		'visible': true
	},
	{
		'key': 'pricing',
		'component': 'Pricing',
		'url': '/pricing',
		'title': 'Pricing',
		'visible': true
	}
];


class AppContentArea extends React.PureComponent<any> {
	getModuleMap = createSelector(
		(accessableFeature: any) => accessableFeature,
		(menuList) => {
			return _.map(menuList, (menu) => {
				const LoadableComponent = lazy(() => import(`components/Website/${menu.component}`));
				return {
					url: menu.url,
					Component: (props: any) => (
						<React.Suspense fallback={<Spin />}>
							<Provider config={menu}>
								<LoadableComponent {...props} />
							</Provider>
						</React.Suspense>
					),
				};
			});
		},
	);

	render() {

		const moduleMap = this.getModuleMap(accessableFeatures);
		const landingPageData = _.find(accessableFeatures, { key: accessableFeatures[0].key });

		const LandingPageMap = this.getModuleMap([{
			key: 'landingPage',
			url: '/',
			component: _.get(landingPageData, 'component'),
			openKeys: _.get(landingPageData, 'hierarchy'),
			selectedKeys: _.get(landingPageData, 'key'),
		}])[0];

		return (
			<Layout.Content
				style={{ overflow: 'hidden', paddingTop: 0 }}
			>
				<ErrorBoundary>
					<Routes>
						<Route key='/' path='/' element={<LandingPageMap.Component />} />
						{_.map(moduleMap, (MenuRouteContent) => {
							return (
								<Route
									key={MenuRouteContent.url}
									path={MenuRouteContent.url}
									element={<MenuRouteContent.Component />}
								/>
							);
						})}

						<Route key={'notFound'} path='/*' element={<ErrorPage error={404} showHomeButton />} />
					</Routes>
				</ErrorBoundary>
			</Layout.Content>
		);
	}
}
export default AppContentArea;
