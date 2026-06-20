import type { ThemeConfig } from 'antd';

export const antdTheme: ThemeConfig = {
	token: {
		colorPrimary: '#1d7bb9',
		fontSize: 12,
		colorText: 'rgba(0, 0, 0, 0.65)',
		colorTextSecondary: 'rgba(0, 0, 0, 0.45)',
	},
	components: {
		Layout: {
			headerHeight: 55,
			headerPadding: '0 12px',
		},
		Table: {
			headerBg: '#e6f7ff',
		},
		Tooltip: {
			fontSize: 11,
		},
		Tabs: {
			titleFontSize: 14,
		},
		Button: {
			contentFontSize: 13,
		},
	},
};
