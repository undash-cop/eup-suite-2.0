/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Settings Component
 */
import React, { useEffect } from 'react';
import { useValues } from 'kea';
import { Button, Card, Descriptions, Modal, Space, Typography } from 'antd';
import { LogoutOutlined, UserOutlined } from '@ant-design/icons';

import appLogic from 'logics/appLogic';
import getTitle from 'utils/getTitle';
import Page from 'app-ui/components/Page';
import { useKeycloak } from 'app-ui/lib/react-keycloak';
import Link from 'components/CustomLink';

const pageTitle = 'Settings';

const Settings: React.FC<AppNS.IProps> = () => {
	const { keycloak } = useKeycloak();
	const { brandName, userDetails } = useValues(appLogic);

	useEffect(() => {
		document.title = getTitle(brandName, pageTitle);
	}, [brandName]);

	const logout = () => {
		Modal.confirm({
			title: 'Are you sure you want to logout?',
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
				<Button type='primary' danger icon={<LogoutOutlined />} onClick={logout} key='logout'>
					Logout
				</Button>,
			]}
		>
			<Space direction='vertical' size='large' style={{ width: '100%' }}>
				<Card title='Account' size='small'>
					<Descriptions column={1} bordered size='small'>
						<Descriptions.Item label='Name'>{userDetails?.name || '—'}</Descriptions.Item>
						<Descriptions.Item label='Email'>{userDetails?.email || '—'}</Descriptions.Item>
					</Descriptions>
					<div style={{ marginTop: 16 }}>
						<Link to='/ui/profile'>
							<Button icon={<UserOutlined />}>Manage Profile</Button>
						</Link>
					</div>
				</Card>

				<Card title='Session' size='small'>
					<Typography.Paragraph type='secondary'>
						Sign out of your account on this device. You will need to sign in again to access the admin
						panel.
					</Typography.Paragraph>
					<Button danger icon={<LogoutOutlined />} onClick={logout}>
						Logout
					</Button>
				</Card>
			</Space>
		</Page>
	);
};

export default Settings;
