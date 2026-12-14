/** Full-bleed product silhouette — company OS workspace, petal accents. */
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
					<stop offset="0%" stopColor="#041012" />
					<stop offset="50%" stopColor="#0a1c20" />
					<stop offset="100%" stopColor="#071618" />
				</linearGradient>
				<linearGradient id="pane" x1="0" y1="0" x2="0" y2="1">
					<stop offset="0%" stopColor="#ffffff" />
					<stop offset="100%" stopColor="#eef3f5" />
				</linearGradient>
				<linearGradient id="accent" x1="0" y1="0" x2="1" y2="1">
					<stop offset="0%" stopColor="#1B57D6" />
					<stop offset="50%" stopColor="#2F9B3A" />
					<stop offset="100%" stopColor="#E8873A" />
				</linearGradient>
			</defs>
			<rect width="1440" height="900" fill="url(#desk)" />
			<circle cx="1180" cy="160" r="260" fill="#1B57D6" opacity="0.16" />
			<circle cx="980" cy="720" r="220" fill="#E8873A" opacity="0.12" />
			<circle cx="1280" cy="520" r="160" fill="#2F9B3A" opacity="0.1" />

			{/* Floating app canvas — anchored right for split hero */}
			<g transform="translate(420 70)">
				<rect width="980" height="760" rx="20" fill="url(#pane)" />
				<rect width="210" height="760" rx="20" fill="#071618" />
				<rect x="210" width="770" height="760" fill="#f3f7f8" />
				<rect x="0" y="0" width="6" height="760" fill="url(#accent)" />

				<text
					x="28"
					y="48"
					fill="#F5F8F9"
					fontFamily="Bricolage Grotesque, sans-serif"
					fontSize="18"
					fontWeight="800"
				>
					EUP Suite
				</text>
				{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
					<rect
						key={i}
						x="22"
						y={88 + i * 44}
						width={i === 2 ? 166 : 150}
						height="26"
						rx="7"
						fill={i === 2 ? '#1aa896' : 'rgba(245,248,249,0.1)'}
					/>
				))}

				<rect x="236" y="28" width="240" height="16" rx="5" fill="#cfd9dd" />
				<rect x="860" y="22" width="92" height="28" rx="7" fill="#071618" />

				{[0, 1, 2, 3].map((i) => (
					<g key={i} transform={`translate(${236 + i * 180} 72)`}>
						<rect width="164" height="86" rx="10" fill="#ffffff" stroke="#cfd9dd" />
						<rect x="14" y="18" width="64" height="8" rx="3" fill="#cfd9dd" />
						<rect x="14" y="40" width="78" height="24" rx="5" fill="#071618" />
					</g>
				))}

				<g transform="translate(236 184)">
					<rect width="716" height="420" rx="12" fill="#ffffff" stroke="#cfd9dd" />
					<rect width="716" height="40" fill="#e8eef0" />
					{[0, 1, 2, 3, 4, 5].map((i) => (
						<g key={i} transform={`translate(0 ${52 + i * 54})`}>
							<rect x="18" y="10" width="110" height="10" rx="3" fill="#143038" opacity="0.8" />
							<rect x="160" y="10" width="150" height="10" rx="3" fill="#5a6d74" opacity="0.4" />
							<rect
								x="380"
								y="4"
								width="78"
								height="22"
								rx="11"
								fill={i % 3 === 0 ? '#e7f6f3' : i % 3 === 1 ? '#f7efe4' : '#e8eef8'}
							/>
							<rect x="560" y="10" width="100" height="10" rx="3" fill="#0d7a6c" opacity="0.75" />
						</g>
					))}
				</g>

				<g transform="translate(236 632)">
					<rect width="716" height="96" rx="12" fill="#071618" />
					<rect x="22" y="24" width="100" height="8" rx="3" fill="#1aa896" />
					<rect x="22" y="46" width="380" height="14" rx="4" fill="rgba(245,248,249,0.78)" />
					<rect x="22" y="70" width="160" height="10" rx="3" fill="rgba(245,248,249,0.28)" />
				</g>
			</g>
		</svg>
	);
}
