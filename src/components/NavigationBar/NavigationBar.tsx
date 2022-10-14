import React from 'react';
import { Menu, Layout, Button } from 'antd';
import { Icon } from '@ant-design/compatible';
import Link from 'components/CustomLink';
import _ from 'lodash';
import { LeftOutlined, RightOutlined } from '@ant-design/icons';
import { ANTD_ICON_BTN_CLASS } from 'app-ui/utils/constants';

/**
 * Navigation Bar
 *
 * @class @name NavigationBar
 */
class NavigationBar extends React.PureComponent<NavigationNS.Props> {
	/**
	 * componentDidMount
	 *
	 * @instance
	 */
	componentDidMount = () => {
		this.props.actions.redirect(this.props.location.pathname.slice(1));
	};

	/**
	 * componentDidUpdate
	 *
	 * @param prevProps
	 * @instance
	 */
	componentDidUpdate = (prevProps: NavigationNS.Props) => {
		const currentPathName = this.props.location.pathname;
		if (currentPathName !== _.get(prevProps, 'location.pathname')) {
			this.props.actions.redirect(currentPathName.slice(1));
		}
	};

	updateSelectedKeys = (selected: Record<string, any>) => {
		const { actions } = this.props;
		const { setSelectedKeys } = actions;
		setSelectedKeys(_.get(selected, 'key', '/'));
	};

	handleOpenKeysChange = (openKeys: string[]) => {
		const { setOpenKeys } = this.props.actions;
		setOpenKeys(_.takeRight(openKeys));
	};

	/**
	 * Render Main Menu items
	 *
	 * @param menuItem
	 */
	renderMenuItem = (menuItem: NavigationNS.IMenuItem): JSX.Element => {
		const link = `/ui${menuItem.url}`;
		return (
			<Menu.Item
				hidden={!menuItem.visible}
				key={menuItem.key}
				icon={<Icon key={`${menuItem.key}-icon`} type={menuItem.icon.type} />}
			>
				<Link to={link} key={menuItem.key}>
					{menuItem.title}
				</Link>
			</Menu.Item>
		);
	};

	/**
	 * Render subMenu
	 *
	 * @param subMenuItem
	 * @member
	 */
	renderSubMenuItem = (subMenuItem: NavigationNS.IMenuItems): JSX.Element[] => {
		return _.map(subMenuItem, (menuItem: NavigationNS.ISubMenuItem | NavigationNS.IMenuItem): JSX.Element => {
			if ('children' in menuItem) {
				const children = _.map(menuItem.children, this.renderMenuItem);
				return (
					<Menu.SubMenu key={menuItem.key} title={menuItem.title} icon={<Icon {...menuItem.icon} />}>
						{children}
					</Menu.SubMenu>
				);
			} else {
				return this.renderMenuItem(menuItem);
			}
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

	/**
	 * Render NavigationBar
	 */
	render() {
		const { menuConfig, selectedKeys, openKeys, collapsed } = this.props;
		const menuItems = this.renderSubMenuItem(menuConfig);

		return (
			<Layout.Sider
				className='ant-layout-sider-custom'
				theme={'light'}
				collapsible={true}
				collapsed={collapsed}
				breakpoint={'lg'}
				width={200}
				collapsedWidth={60}
				trigger={this.renderSiderTrigger()}
			>
				<Menu
					inlineIndent={12}
					theme='light'
					mode='inline'
					selectedKeys={selectedKeys}
					openKeys={openKeys}
					onOpenChange={this.handleOpenKeysChange}
					onSelect={this.updateSelectedKeys}
					className='sider-menu'
				>
					{menuItems}
					<Menu.Item
						key={999}
						disabled
						style={{ textAlign: 'center', paddingBottom: '60px', height: '70px' }}
					>
						{!collapsed && 'Suite Version: 2.0'}
					</Menu.Item>
				</Menu>
			</Layout.Sider>
		);
	}
}

export default NavigationBar;
