/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Settings Component
 */
import React, { useEffect } from 'react';
import _ from 'lodash';
import { useValues } from 'kea';
import { Tabs, Spin, Card, Button, Modal } from 'antd';

import appLogic from 'logics/appLogic';
import { APP_ADMIN_ROLE } from 'app-ui/config/rolesConfig';
import getTitle from 'utils/getTitle';
import Page from 'app-ui/components/Page';
import { useKeycloak } from 'app-ui/lib/react-keycloak';

interface ITab {
	key: string;
	title: string;
	component: string;
	visible: boolean;
	role?: string | undefined;
}

const pageTitle = 'Settings';

const tabDetails: ITab[] = [
	{
		title: 'Search Results',
		key: 'search',
		component: 'Search',
		visible: true,
	},
	{
		title: 'Documents',
		key: 'documents',
		component: 'Documents',
		visible: true,
	},
	{
		title: 'Master Data',
		key: 'master_data',
		component: 'MasterData',
		visible: true,
	},
	{
		title: 'Category Mapping',
		key: 'category_mapping',
		component: 'CategoryMapping',
		visible: true,
	},
	{
		title: 'Users',
		key: 'users',
		component: 'UserManagement',
		visible: true,
	},
	{
		title: 'Reporting',
		key: 'reporting',
		component: 'Reporting',
		visible: true,
	},
	{
		title: 'Custom Fields',
		key: 'custom fields',
		component: 'CustomFields',
		visible: true,
	},
	{
		title: 'Workspace',
		key: 'workspace',
		component: 'Workspace',
		visible: true,
		role: APP_ADMIN_ROLE,
	},
];

const Settings: React.FC<AppNS.IProps> = () => {
	const { keycloak } = useKeycloak();
	const { brandName, userDetails } = useValues(appLogic);
	const accessibleTabs = _.filter(tabDetails, (eachTab) =>
		eachTab.role ? _.includes(_.get(userDetails, 'realmRoles', []), eachTab.role) : true,
	);

	useEffect(() => {
		document.title = getTitle(brandName, pageTitle);
	}, []);

	const handleTabChange = (activeTab: string) => {
		const tabSelected = _.find(tabDetails, ['key', activeTab]);
		if (tabSelected) {
			console.log({
				category: 'Settings',
				action: 'tab-Change',
				name: tabSelected.title,
			});
		}
	};

	const logout = () => {
		Modal.confirm({
			title: 'Are you sure you want to logout ?',
			onOk: () => {
				localStorage.clear();
				sessionStorage.clear();
				return keycloak?.logout();
			},
			okText: 'Logout',
		});
	};

	return (
		<Page
			title={pageTitle}
			extra={[
				<Button type='primary' onClick={logout} key='logout'>
					Logout
				</Button>,
			]}
		>
			<Card size='small' className='settings'>
				<Tabs size='small' destroyInactiveTabPane onChange={handleTabChange}>
					{_.map(accessibleTabs, (eachTab) => {
						// const LoadableComponent = lazy(() => import(`components/Settings/${eachTab.component}`));
						return (
							<Tabs.TabPane key={eachTab.key} tab={eachTab.title}>
								<React.Suspense fallback={<Spin />}>{/* <LoadableComponent /> */}</React.Suspense>
							</Tabs.TabPane>
						);
					})}
				</Tabs>
			</Card>
		</Page>
	);
};

export default Settings;
