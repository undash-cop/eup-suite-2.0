import _ from 'lodash';
import { kea, MakeLogicType } from 'kea';
import { get } from '../utils/logicUtils';

import AppLogic from 'logics/appLogic';
import { URL_CONFIG } from 'app-ui/config/menuconfig';

type NavigationLogicType = MakeLogicType<NavigationNS.IValues, NavigationNS.IActions>;

const logic = kea<NavigationLogicType>({
	connect: {
		values: [AppLogic, ['accessableFeatures', 'menuConfig', 'basePath']],
	},

	path: () => ['navigations'],

	defaults: {
		collapsed: false,
		selectedKeys: [],
		openKeys: [],
	},

	actions: () => ({
		setCollapsed: (collapsed: boolean) => ({ collapsed }),
		setOpenKeys: (openKeys: string[]) => ({ openKeys }),
		setSelectedKeys: (selectedKeys: string[]) => ({ selectedKeys }),
		redirect: (nextURL: string) => ({ nextURL }),
		setNavigationKeys: (selectedKeys: string[], openKeys: string[]) => ({ selectedKeys, openKeys }),
	}),

	listeners: ({ actions, values }) => ({
		redirect: ({ nextURL }) => {
			const { basePath, accessableFeatures } = values;
			let url = `/${nextURL}`;
			if (basePath && _.startsWith(url, basePath)) {
				url = url.slice(basePath.length);
			}
			if (_.includes(['', '/'], url)) {
				console.log('aa');
				actions.setNavigationKeys([URL_CONFIG.search], []);
			} else {
				console.log('b');
				const match = _.find(accessableFeatures, (item) => _.startsWith(url, _.get(item, 'url')));
				actions.setNavigationKeys([_.get(match, 'key', '')], _.get(match, 'hierarchy', []));
			}
		},
	}),

	reducers: () => ({
		collapsed: {
			setCollapsed: get<boolean>('collapsed'),
		},
		openKeys: {
			setOpenKeys: get<string[]>('openKeys'),
			setNavigationKeys: get<string[]>('openKeys'),
		},
		selectedKeys: {
			setSelectedKeys: get<string[]>('selectedKeys'),
			setNavigationKeys: get<string[]>('selectedKeys'),
		},
	}),
});

export default logic;
