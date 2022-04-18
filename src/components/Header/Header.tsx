/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Header component
 */

import React, { useState } from 'react';
import { useValues } from 'kea';
import { Avatar, Layout, Dropdown, Menu } from 'antd';
import { BankOutlined, BookOutlined, LogoutOutlined, SettingOutlined, UserOutlined } from '@ant-design/icons';
import _ from 'lodash';

import appLogic from 'logics/appLogic';
import { useKeycloak } from 'app-ui/lib/react-keycloak';

/**
 * functional component for Header
 */
const Header = () => {
	const { keycloak } = useKeycloak();
	const [imgSrc, updateSrc] = useState(window.LOGO);
	const { brandName, userDetails } = useValues(appLogic);
	const menu = (
		<Menu>
			<Menu.Item icon={<UserOutlined />}>
				<div>{userDetails.name}</div>
				<div>({userDetails.email})</div>
			</Menu.Item>
			<Menu.Divider />
			<Menu.Item icon={<BankOutlined />}>Organization Profile</Menu.Item>
			<Menu.Item icon={<BookOutlined />}>Billing Information</Menu.Item>
			<Menu.Divider />
			<Menu.Item icon={<SettingOutlined />}>Settings</Menu.Item>
			<Menu.Divider />
			<Menu.Item icon={<LogoutOutlined />} onClick={() => keycloak?.logout()}>
				Logout
			</Menu.Item>
		</Menu>
	);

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
			</div>
			<div>
				<Dropdown overlay={menu} trigger={['click']}>
					<Avatar size={45} className='user-avatar'>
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
