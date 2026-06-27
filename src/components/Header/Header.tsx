/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Header component
 */

import React, { useState } from 'react';
import { useValues } from 'kea';
import { Avatar, Layout, Dropdown, Menu, Popover, Descriptions } from 'antd';
import { BankOutlined, LogoutOutlined, SettingOutlined, UserOutlined } from '@ant-design/icons';
import _ from 'lodash';
import Link from 'components/CustomLink';
import AdminSearch from 'components/common/AdminSearch';
import appLogic from 'logics/appLogic';
import { useKeycloak } from 'app-ui/lib/react-keycloak';
import { DEFAULT_APP_LOGO } from 'utils/constants';
import { createPath } from 'utils/url';

const headerLogo = (): string => {
	const configured = (window.APP_LOGO as string | undefined) || DEFAULT_APP_LOGO;
	return configured.startsWith('./') ? createPath(`/${configured.slice(2)}`) : configured;
};

/**
 * functional component for Header
 */
const Header = () => {
	const { keycloak } = useKeycloak();
	const [imgSrc, updateSrc] = useState(headerLogo());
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
			{canUseSettings && <Menu.Divider />}
			{canUseSettings && (
				<Menu.Item key={3} icon={<SettingOutlined />}>
					<Link to={'/ui/settings'} key={31}>
						Settings
					</Link>
				</Menu.Item>
			)}
			<Menu.Divider />
			<Menu.Item key={4} icon={<LogoutOutlined />} onClick={() => keycloak?.logout()}>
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
						height={40}
						src={imgSrc}
						onError={() => updateSrc(createPath('/svg/logo-light.png'))}
						alt={`${brandName} Logo`}
						className='admin-header-logo'
					/>
				</a>
				<Popover
					title={<span style={{ display: 'block', textAlign: 'center' }}>{organization?.companyname} </span>}
					content={companyContent}
					placement='rightTop'
				>
					{organization?.logo ? (
						<img height={40} src={organization?.logo} className='admin-header-org-logo' />
					) : (
						<span className='admin-header-org-name'>{organization?.companyname}</span>
					)}
				</Popover>
			</div>
			<div className='admin-header-center'>
				<AdminSearch />
			</div>
			<div className='admin-header-actions'>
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
