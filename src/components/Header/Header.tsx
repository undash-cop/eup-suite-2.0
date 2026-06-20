/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Header component
 */

import React, { useState } from 'react';
import { useValues } from 'kea';
import { Avatar, Layout, Dropdown, Menu, Popover, Descriptions } from 'antd';
import { BankOutlined, LogoutOutlined, SettingOutlined, UserOutlined, WalletOutlined } from '@ant-design/icons';
import _ from 'lodash';
import Link from 'components/CustomLink';
import appLogic from 'logics/appLogic';
import { useKeycloak } from 'app-ui/lib/react-keycloak';

/**
 * functional component for Header
 */
const Header = () => {
	const { keycloak } = useKeycloak();
	const [imgSrc, updateSrc] = useState(window.LOGO);
	const { brandName, userDetails, realmRoles, organization } = useValues(appLogic);
	const isAdmin = _.includes(realmRoles, 'view-admin');
	const canUseSettings = _.includes(realmRoles, 'view-settings');

	const menu = (
		<Menu>
			<Menu.Item key={1} icon={<UserOutlined />}>
				<Link to={'/ui/profile'} key={11}>
					<div>{userDetails.name}</div>
					<div>({userDetails.email})</div>
				</Link>
			</Menu.Item>
			{isAdmin && <Menu.Divider />}
			{isAdmin && (
				<Menu.Item key={2} icon={<BankOutlined />}>
					<Link to={'/ui/admin/organization'} key={21}>
						Organization Profile
					</Link>
				</Menu.Item>
			)}
			{isAdmin && (
				<Menu.Item key={3} icon={<WalletOutlined />}>
					<Link to={'/ui/admin/subscriptions'} key={31}>
						Billing Information
					</Link>
				</Menu.Item>
			)}
			{canUseSettings && <Menu.Divider />}
			{canUseSettings && (
				<Menu.Item key={4} icon={<SettingOutlined />}>
					<Link to={'/ui/settings'} key={41}>
						Settings
					</Link>
				</Menu.Item>
			)}
			<Menu.Divider />
			<Menu.Item key={5} icon={<LogoutOutlined />} onClick={() => keycloak?.logout()}>
				Logout
			</Menu.Item>
		</Menu>
	);

	const companyContent = () => {
		return (
			<Descriptions className='company-popover' column={1}>
				<Descriptions.Item label='TimeZone'> {organization?.timezone}</Descriptions.Item>
				<Descriptions.Item label='Main Phone'> {organization?.mainphone}</Descriptions.Item>
				{organization?.companyaddress && (
					<Descriptions.Item label='Address'> {organization?.companyaddress}</Descriptions.Item>
				)}
			</Descriptions>
		);
	};

	return (
		<Layout.Header className='headerStyle' style={{ position: 'fixed', zIndex: 1, width: '100%' }}>
			<div className={'imageWrapperStyle'}>
				<a href='/'>
					<img
						height={60}
						src={imgSrc}
						onError={() => updateSrc('./svg/logo.png')}
						alt={`${brandName} Logo`}
						className='attachment-large size-large'
					/>
				</a>
				<Popover
					title={<span style={{ display: 'block', textAlign: 'center' }}>{organization?.companyname} </span>}
					content={companyContent}
					placement='rightTop'
				>
					{organization?.logo ? (
						<img height={60} src={organization?.logo} className='attachment-large size-large' />
					) : (
						_.upperCase(organization?.companyname)
					)}
				</Popover>
			</div>
			<div>
				<Dropdown dropdownRender={() => menu} trigger={['click']}>
					<Avatar size={40} className='user-avatar'>
						{_.join(
							_.map(_.split(userDetails.name, ' '), (d) => d[0].toUpperCase()),
							' ',
						)}
					</Avatar>
				</Dropdown>
			</div>
		</Layout.Header>
	);
};

export default Header;
