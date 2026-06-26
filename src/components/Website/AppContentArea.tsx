import React, { lazy } from 'react';
import { Spin } from 'antd';
import { Routes, Route } from 'react-router-dom';

import ErrorPage from 'components/ErrorBoundary/ErrorPage';
import ErrorBoundary from 'components/ErrorBoundary';

const ProductHome = lazy(() => import('components/Website/ProductHome'));
const ProductFeatures = lazy(() => import('components/Website/ProductFeatures'));
const ProductPricing = lazy(() => import('components/Website/ProductPricing'));

const SuspenseWrap: React.FC<{ children: React.ReactNode }> = ({ children }) => (
	<React.Suspense fallback={<Spin style={{ display: 'block', margin: '80px auto' }} />}>{children}</React.Suspense>
);

const AppContentArea: React.FC = () => {
	return (
		<ErrorBoundary>
			<Routes>
				<Route
					path='/'
					element={
						<SuspenseWrap>
							<ProductHome />
						</SuspenseWrap>
					}
				/>
				<Route
					path='/features'
					element={
						<SuspenseWrap>
							<ProductFeatures />
						</SuspenseWrap>
					}
				/>
				<Route
					path='/pricing'
					element={
						<SuspenseWrap>
							<ProductPricing />
						</SuspenseWrap>
					}
				/>
				<Route path='/*' element={<ErrorPage error={404} showHomeButton homeTo='/' />} />
			</Routes>
		</ErrorBoundary>
	);
};

export default AppContentArea;
