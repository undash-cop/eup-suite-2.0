import React from 'react';
import { Layout } from 'antd';
import { useLocation } from 'react-router-dom';
import { useValues } from 'kea';

import ContentArea from '../ContentArea';
import Header from '../Header';
import NavigationBar from '../NavigationBar';
import appLogic from 'logics/appLogic';

const AppLayout = () => {
	const { hasManageAccess } = useValues(appLogic);
	const location = useLocation();
	return (
		<Layout hasSider={hasManageAccess}>
			<Header />
			<Layout.Content>
				{hasManageAccess && <NavigationBar location={location} />}
				<ContentArea searchOnly={!hasManageAccess} />
			</Layout.Content>
		</Layout>
	);
};

export default AppLayout;
