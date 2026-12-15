import {
	createContext,
	useCallback,
	useContext,
	useEffect,
	useMemo,
	useState,
	type ReactNode,
} from 'react';

export const THEME_IDS = ['signal', 'jade', 'forge', 'slate'] as const;
export type ThemeId = (typeof THEME_IDS)[number];

export type ThemeMeta = {
	id: ThemeId;
	label: string;
	blurb: string;
	swatch: [string, string, string];
};

export const themes: ThemeMeta[] = [
	{
		id: 'signal',
		label: 'Signal',
		blurb: 'Clean SaaS blue — sharp and product-forward.',
		swatch: ['#146ef5', '#0b0f14', '#f5f6f8'],
	},
	{
		id: 'jade',
		label: 'Jade',
		blurb: 'Cool ink with jade accents — calm India-tech.',
		swatch: ['#0f766e', '#0b1c1a', '#eef6f4'],
	},
	{
		id: 'forge',
		label: 'Forge',
		blurb: 'Charcoal workbench with copper highlights.',
		swatch: ['#c45c26', '#141210', '#f3efe9'],
	},
	{
		id: 'slate',
		label: 'Slate',
		blurb: 'Graphite + cyan — technical and precise.',
		swatch: ['#0891b2', '#0f1419', '#eef2f6'],
	},
];

const STORAGE_KEY = 'eup-theme';

function isThemeId(value: string | null | undefined): value is ThemeId {
	return THEME_IDS.includes(value as ThemeId);
}

function readStoredTheme(): ThemeId {
	try {
		const raw = localStorage.getItem(STORAGE_KEY);
		if (isThemeId(raw)) return raw;
	} catch {
		/* ignore */
	}
	return 'signal';
}

function applyTheme(id: ThemeId) {
	document.documentElement.setAttribute('data-theme', id);
}

type ThemeContextValue = {
	theme: ThemeId;
	setTheme: (id: ThemeId) => void;
	themes: ThemeMeta[];
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
	const [theme, setThemeState] = useState<ThemeId>(() =>
		typeof document !== 'undefined' ? readStoredTheme() : 'signal',
	);

	useEffect(() => {
		applyTheme(theme);
		try {
			localStorage.setItem(STORAGE_KEY, theme);
		} catch {
			/* ignore */
		}
	}, [theme]);

	const setTheme = useCallback((id: ThemeId) => {
		setThemeState(id);
	}, []);

	const value = useMemo(
		() => ({
			theme,
			setTheme,
			themes,
		}),
		[theme, setTheme],
	);

	return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
	const ctx = useContext(ThemeContext);
	if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
	return ctx;
}

/** Apply theme before React paints to avoid flash */
export function bootstrapTheme() {
	applyTheme(readStoredTheme());
}
