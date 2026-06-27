import type { ThemeConfig } from 'antd';

/** Shared with public product site — see src/styles/product-site.less */
export const brandColors = {
	primary: '#0f766e',
	primaryDark: '#115e59',
	text: '#0f172a',
	textMuted: '#64748b',
	border: '#e2e8f0',
	surface: '#ffffff',
	layout: '#f1f5f9',
};

export const antdTheme: ThemeConfig = {
	token: {
		colorPrimary: brandColors.primary,
		colorInfo: brandColors.primary,
		colorSuccess: '#059669',
		colorWarning: '#d97706',
		colorError: '#dc2626',
		colorText: brandColors.text,
		colorTextSecondary: brandColors.textMuted,
		colorTextTertiary: '#94a3b8',
		colorBorder: brandColors.border,
		colorBorderSecondary: '#f1f5f9',
		colorBgLayout: brandColors.layout,
		colorBgContainer: brandColors.surface,
		colorBgElevated: brandColors.surface,
		fontFamily: "'Inter', 'Roboto', 'Helvetica Neue', Arial, sans-serif",
		fontSize: 14,
		borderRadius: 8,
		controlHeight: 36,
		lineHeight: 1.5,
		boxShadow: '0 1px 2px rgba(15, 23, 42, 0.06)',
		boxShadowSecondary: '0 8px 24px rgba(15, 23, 42, 0.08)',
	},
	components: {
		Layout: {
			headerHeight: 64,
			headerPadding: '0 20px',
			headerBg: brandColors.surface,
			bodyBg: brandColors.layout,
			siderBg: brandColors.surface,
			triggerBg: brandColors.surface,
		},
		Menu: {
			itemBorderRadius: 8,
			itemHeight: 40,
			itemSelectedColor: brandColors.primaryDark,
			itemSelectedBg: '#ecfdf5',
			itemHoverBg: '#f8fafc',
			activeBarBorderWidth: 0,
			iconSize: 16,
		},
		Table: {
			headerBg: '#f8fafc',
			headerColor: '#475569',
			headerSplitColor: brandColors.border,
			borderColor: brandColors.border,
			rowHoverBg: '#f8fafc',
		},
		Card: {
			borderRadiusLG: 12,
			paddingLG: 20,
		},
		Button: {
			contentFontSize: 14,
			paddingInline: 16,
		},
		Input: {
			paddingBlock: 8,
		},
		Tabs: {
			titleFontSize: 14,
		},
		Tooltip: {
			fontSize: 12,
		},
	},
};
