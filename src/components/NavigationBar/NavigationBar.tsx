/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Navigation Bar
 */

import React from 'react';
import { Menu, Layout, Button } from 'antd';
import Link from 'components/CustomLink';
import _ from 'lodash';
import { LeftOutlined, RightOutlined } from '@ant-design/icons';
import { ANTD_ICON_BTN_CLASS } from 'app-ui/utils/constants';

import { getMenuIcon } from './menuIcons';

class NavigationBar extends React.PureComponent<NavigationNS.Props> {
	componentDidMount = () => {
		this.props.actions.redirect(this.props.location.pathname.slice(1));
	};

	componentDidUpdate = (prevProps: NavigationNS.Props) => {
		const currentPathName = this.props.location.pathname;
		if (currentPathName !== _.get(prevProps, 'location.pathname')) {
			this.props.actions.redirect(currentPathName.slice(1));
		}
	};

	updateSelectedKeys = (selected: { key: string }) => {
		const { actions } = this.props;
		const { setSelectedKeys } = actions;
		setSelectedKeys([selected.key ?? '/']);
	};

	handleOpenKeysChange = (openKeys: string[]) => {
		const { setOpenKeys } = this.props.actions;
		setOpenKeys(_.takeRight(openKeys));
	};

	renderMenuItem = (menuItem: NavigationNS.IMenuItem): JSX.Element => {
		const link = `/ui${menuItem.url}`;
		return (
			<Menu.Item hidden={!menuItem.visible} key={menuItem.key} icon={getMenuIcon(menuItem.icon.type)}>
				<Link to={link} key={menuItem.key}>
					{menuItem.title}
				</Link>
			</Menu.Item>
		);
	};

	renderSubMenuItem = (subMenuItem: NavigationNS.IMenuItems): JSX.Element[] => {
		return _.map(subMenuItem, (menuItem: NavigationNS.ISubMenuItem | NavigationNS.IMenuItem): JSX.Element => {
			if ('children' in menuItem) {
				const children = _.map(menuItem.children, this.renderMenuItem);
				return (
					<Menu.SubMenu key={menuItem.key} title={menuItem.title} icon={getMenuIcon(menuItem.icon.type)}>
						{children}
					</Menu.SubMenu>
				);
			}
			return this.renderMenuItem(menuItem);
		});
	};

	renderSiderTrigger = (): JSX.Element => {
		const { collapsed } = this.props;
		return (
			<div style={{ justifyContent: 'space-between', alignItems: 'center' }}>
				<Button
					type='text'
					className={ANTD_ICON_BTN_CLASS}
					icon={collapsed ? <RightOutlined /> : <LeftOutlined />}
					style={{ width: '100%', height: '45px' }}
					onClick={() => this.props.actions.setCollapsed(!collapsed)}
				/>
			</div>
		);
	};

	render() {
		const { menuConfig, selectedKeys, openKeys, collapsed } = this.props;
		const menuItems = this.renderSubMenuItem(menuConfig);

		return (
			<Layout.Sider
				className='ant-layout-sider-custom'
				theme='light'
				collapsible
				collapsed={collapsed}
				breakpoint='lg'
				width={220}
				collapsedWidth={64}
				trigger={this.renderSiderTrigger()}
			>
				<Menu
					inlineIndent={14}
					theme='light'
					mode='inline'
					selectedKeys={selectedKeys}
					openKeys={openKeys}
					onOpenChange={this.handleOpenKeysChange}
					onSelect={this.updateSelectedKeys}
					className='sider-menu'
				>
					{menuItems}
					<Menu.Item key='suite-version' disabled>
						{!collapsed && 'EUP Suite 2.0'}
					</Menu.Item>
				</Menu>
			</Layout.Sider>
		);
	}
}

export default NavigationBar;
