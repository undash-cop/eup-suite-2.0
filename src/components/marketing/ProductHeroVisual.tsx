/** Full-bleed product silhouette for the marketing hero — shows the company OS UI. */
export function ProductHeroVisual() {
	return (
		<svg
			aria-hidden
			viewBox="0 0 1440 900"
			className="h-full w-full object-cover"
			xmlns="http://www.w3.org/2000/svg"
		>
			<defs>
				<linearGradient id="desk" x1="0" y1="0" x2="1" y2="1">
					<stop offset="0%" stopColor="#0f2a31" />
					<stop offset="55%" stopColor="#123841" />
					<stop offset="100%" stopColor="#0b1f24" />
				</linearGradient>
				<linearGradient id="pane" x1="0" y1="0" x2="0" y2="1">
					<stop offset="0%" stopColor="#f8fbfc" />
					<stop offset="100%" stopColor="#e8eef1" />
				</linearGradient>
			</defs>
			<rect width="1440" height="900" fill="url(#desk)" />
			<circle cx="220" cy="120" r="220" fill="#1ec8b2" opacity="0.14" />
			<circle cx="1240" cy="180" r="280" fill="#0f8f80" opacity="0.16" />

			{/* App window */}
			<g transform="translate(180 110)">
				<rect width="1080" height="680" rx="18" fill="url(#pane)" />
				<rect width="220" height="680" rx="18" fill="#0b1f24" />
				<rect x="220" width="860" height="680" fill="#f4f8f9" />

				{/* Sidebar brand + nav */}
				<text x="36" y="52" fill="#1ec8b2" fontFamily="Syne, sans-serif" fontSize="20" fontWeight="800">
					EUP 3.0
				</text>
				{[0, 1, 2, 3, 4, 5, 6].map((i) => (
					<rect
						key={i}
						x="28"
						y={96 + i * 46}
						width={i === 0 ? 164 : 148}
						height="28"
						rx="8"
						fill={i === 0 ? '#1ec8b2' : 'rgba(248,251,252,0.12)'}
					/>
				))}

				{/* Top bar */}
				<rect x="248" y="28" width="280" height="18" rx="6" fill="#d5e0e4" />
				<rect x="940" y="24" width="100" height="28" rx="8" fill="#0b1f24" />

				{/* KPI strip */}
				{[0, 1, 2, 3].map((i) => (
					<g key={i} transform={`translate(${248 + i * 200} 78)`}>
						<rect width="180" height="92" rx="12" fill="#ffffff" stroke="#d5e0e4" />
						<rect x="16" y="18" width="72" height="10" rx="4" fill="#d5e0e4" />
						<rect x="16" y="42" width="88" height="28" rx="6" fill="#0b1f24" />
					</g>
				))}

				{/* Invoice table */}
				<g transform="translate(248 198)">
					<rect width="780" height="360" rx="12" fill="#ffffff" stroke="#d5e0e4" />
					<rect width="780" height="44" rx="12" fill="#eef3f5" />
					{[0, 1, 2, 3, 4].map((i) => (
						<g key={i} transform={`translate(0 ${56 + i * 56})`}>
							<rect x="20" y="8" width="120" height="12" rx="4" fill="#163038" opacity="0.75" />
							<rect x="180" y="8" width="160" height="12" rx="4" fill="#5b6f76" opacity="0.45" />
							<rect x="420" y="4" width="88" height="22" rx="11" fill={i % 2 ? '#e8f8f5' : '#f7efe0'} />
							<rect x="620" y="8" width="96" height="12" rx="4" fill="#0f8f80" opacity="0.7" />
						</g>
					))}
				</g>

				{/* AI brief strip */}
				<g transform="translate(248 580)">
					<rect width="780" height="84" rx="12" fill="#0b1f24" />
					<rect x="24" y="22" width="120" height="10" rx="4" fill="#1ec8b2" />
					<rect x="24" y="44" width="420" height="16" rx="5" fill="rgba(248,251,252,0.75)" />
				</g>
			</g>
		</svg>
	);
}
