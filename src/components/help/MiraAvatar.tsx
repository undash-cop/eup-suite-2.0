export function MiraAvatar({ size = 36 }: { size?: number }) {
	return (
		<svg
			width={size}
			height={size}
			viewBox="0 0 64 64"
			role="img"
			aria-label="Mira"
			className="shrink-0 rounded-full"
		>
			<circle cx="32" cy="32" r="32" fill="#c9efe8" />
			<path d="M14 64c2-12 8-18 18-18s16 6 18 18" fill="#17685f" />
			<path d="M16 34c0-14 7-24 16-24s16 10 16 24c0 4-1 8-2 10-2-10-6-14-14-14s-12 4-14 14c-1-2-2-6-2-10z" fill="#241c18" />
			<ellipse cx="32" cy="33" rx="12.5" ry="14" fill="#f3c7a6" />
			<path d="M19.5 30c1.5-10 6.5-16 12.5-16s11 6 12.5 16c-3.5-4-7.5-6-12.5-6s-9 2-12.5 6z" fill="#241c18" />
			<path d="M20 36c1.2 2.2 2.2 3.2 3.2 3.6" fill="none" stroke="#241c18" strokeWidth="2.2" strokeLinecap="round" />
			<path d="M44 36c-1.2 2.2-2.2 3.2-3.2 3.6" fill="none" stroke="#241c18" strokeWidth="2.2" strokeLinecap="round" />
			<ellipse cx="27.2" cy="33.2" rx="1.5" ry="1.8" fill="#241c18" />
			<ellipse cx="36.8" cy="33.2" rx="1.5" ry="1.8" fill="#241c18" />
			<path d="M28.4 39.2c1.4 1.8 5.8 1.8 7.2 0" fill="none" stroke="#c46d66" strokeWidth="1.5" strokeLinecap="round" />
			<circle cx="47.5" cy="16.5" r="6" fill="#0f9f8c" stroke="#f7fffd" strokeWidth="1.5" />
			<path d="M45.2 16.6l1.6 1.6 3.2-3.4" fill="none" stroke="#f7fffd" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
		</svg>
	);
}
