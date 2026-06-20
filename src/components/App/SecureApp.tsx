/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Secure app
 */

import React from 'react';
import _ from 'lodash';
import { useActions } from 'kea';

import appLogic from 'logics/appLogic';
import type Keycloak from 'keycloak-js';
import { KeycloakProvider } from 'lib/react-keycloak';
import { client } from 'app-ui/utils/AuthHelper';
import { detachedAppLoader } from 'app-ui/utils/common';
import api from 'client/index';

const LazyLayout = React.lazy(() => import('./AppLayout'));

const SecureApp: React.FC = () => {
	const { syncAppData } = useActions(appLogic);

	const handleAuthSuccess = (keycloak: Keycloak): void => {
		const { tokenParsed } = keycloak;
		const user = {
			id: _.get(tokenParsed, 'sub') as string,
			email: _.get(tokenParsed, 'email'),
			name: `${_.get(tokenParsed, 'given_name')} ${_.get(tokenParsed, 'family_name')}`,
			realmRoles: _.get(tokenParsed, 'realm_access.roles'),
		};

		const basePath = _.get(window, 'basePath', '').slice(0, -1);
		api.init(keycloak);
		syncAppData(user, false, basePath);
		detachedAppLoader();
	};

	return (
		<KeycloakProvider client={client} autoInit={true} onSuccess={handleAuthSuccess}>
			<React.Suspense fallback={<h1>Taking longer than expected</h1>}>
				<LazyLayout />
			</React.Suspense>
		</KeycloakProvider>
	);
};

export default SecureApp;
