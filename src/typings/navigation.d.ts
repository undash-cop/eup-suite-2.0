declare namespace NavigationNS {
	interface IMenuItem {
		key: string;
		icon: {
			type: string;
			theme?: 'filled' | 'outlined' | 'twoTone';
		};
		title: string;
		path: string;
		url: string;
		visible: boolean;
	}

	type ISubMenuItem = {
		key: string;
		icon: {
			type: string;
			theme?: 'filled' | 'outlined' | 'twoTone';
		};
		title: string;
		children: (ISubMenuItem | IMenuItem)[];
	};

	type IMenuItems = (ISubMenuItem | IMenuItem)[];

	interface IStoreStates {
		route?: string;
		nextRoute?: string;
		collapsed: boolean;
		openKeys: string[];
		selectedKeys: string[];
		accessableFeatures: any[];
		basePath: string;
		menuConfig: any;
	}

	interface IActions {
		setSelectedKeys: (selectedKeys: string[]) => { selectedKeys };
		setOpenKeys: (openKeys: string[]) => { openKeys };
		setCollapsed: (collapsed: boolean) => { collapsed };
		redirect: (nextURL: string) => { nextURL };
		setNavigationKeys: (selectedKeys: string[], openKeys: string[]) => { selectedKeys; openKeys };
	}
	interface IValues {
		collapsed: boolean;
		openKeys: string[];
		selectedKeys: string[];
		accessableFeatures: any[];
		basePath: string;
		menuConfig: any;
	}

	type Location = import('react-router-dom').Location;
	interface Props extends IStoreStates {
		actions: IActions;
		location: Location;
	}
}
