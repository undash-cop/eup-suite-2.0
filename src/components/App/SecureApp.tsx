/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Secure app
 */

import React from 'react';
import _ from 'lodash';
import { Layout } from 'antd';
import { useActions, useValues } from 'kea';
import { useLocation } from 'react-router-dom';

import ContentArea from '../ContentArea';
import Header from '../Header';
import NavigationBar from '../NavigationBar';
import appLogic from 'logics/appLogic';
import { KeycloakProvider } from 'lib/react-keycloak';
import { client } from 'app-ui/utils/AuthHelper';
import { detachedAppLoader } from 'app-ui/utils/common';
import api from 'client/index';

const SecureApp: React.FC = () => {
	const { syncAppData } = useActions(appLogic);
	const { hasManageAccess } = useValues(appLogic);
	const location = useLocation();

	const handleAuthSuccess = (keycloak: Keycloak.KeycloakInstance): void => {
		const { tokenParsed } = keycloak;
		const user = {
			id: _.get(tokenParsed, 'sub') as string,
			email: _.get(tokenParsed, 'email'),
			name: `${_.get(tokenParsed, 'given_name')} ${_.get(tokenParsed, 'family_name')}`,
			realmRoles: _.get(tokenParsed, 'realm_access.roles'),
		};

		const basePath = _.get(window, 'basePath', '').slice(0, -1);
		syncAppData(user, false, basePath);
		detachedAppLoader();
		api.init(keycloak);
	};

	return (
		<KeycloakProvider client={client} autoInit={true} onSuccess={handleAuthSuccess}>
			<React.Suspense fallback={<h1>Taking longer than expected</h1>}>
				<Layout hasSider={hasManageAccess}>
					<Header />
					<Layout.Content>
						{hasManageAccess && <NavigationBar location={location} />}
						<ContentArea searchOnly={!hasManageAccess} />
					</Layout.Content>
				</Layout>
			</React.Suspense>
		</KeycloakProvider>
	);
};

export default SecureApp;
