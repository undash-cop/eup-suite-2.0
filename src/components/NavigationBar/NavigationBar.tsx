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
		console.log(this.props.location);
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
		const link = `${menuItem.url}`;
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
					<Menu.SubMenu key={menuItem.title} title={menuItem.title} icon={<Icon {...menuItem.icon} />}>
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
			<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
				<Button
					type='text'
					className={ANTD_ICON_BTN_CLASS}
					icon={collapsed ? <RightOutlined /> : <LeftOutlined />}
					style={{ width: '30px', height: '45px' }}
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
				theme={'light'}
				collapsible={true}
				collapsed={collapsed}
				breakpoint={'lg'}
				width={180}
				trigger={this.renderSiderTrigger()}
			>
				<Menu
					inlineIndent={8}
					theme='light'
					mode='inline'
					selectedKeys={selectedKeys}
					openKeys={openKeys}
					onOpenChange={this.handleOpenKeysChange as any}
					onSelect={this.updateSelectedKeys}
				>
					{menuItems}
				</Menu>
			</Layout.Sider>
		);
	}
}

export default NavigationBar;
