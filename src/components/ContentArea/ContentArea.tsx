import React, { lazy } from 'react';
import _ from 'lodash';
import { Layout, Spin } from 'antd';
import { Routes, Route } from 'react-router-dom';
import { createSelector } from 'reselect';

import ErrorPage from 'components/ErrorBoundary/ErrorPage';
import ErrorBoundary from 'components/ErrorBoundary';
import Provider from 'app-ui/lib/personalization/Provider';

class ContentArea extends React.PureComponent<any> {
	getModuleMap = createSelector(
		(accessableFeature: any) => accessableFeature,
		(menuList) => {
			return _.map(menuList, (menu) => {
				const LoadableComponent = lazy(() => import(`pages/${menu.component}`));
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
		const { accessableFeatures, landingPage, collapsed, searchOnly } = this.props;
		const moduleMap = this.getModuleMap(accessableFeatures);
		const LandingPageMap = this.getModuleMap([landingPage])[0];

		return (
			<Layout.Content
				className={searchOnly ? undefined : collapsed ? 'collapsed' : 'expanded'}
				style={{ overflow: 'hidden' }}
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
export default ContentArea;
