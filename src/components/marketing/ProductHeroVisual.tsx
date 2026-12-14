/** Elevated product canvas for Webflow-style SaaS showcase. */
export function ProductHeroVisual() {
	return (
		<svg
			aria-hidden
			viewBox="0 0 1280 820"
			className="h-full w-full"
			xmlns="http://www.w3.org/2000/svg"
		>
			<defs>
				<linearGradient id="desk" x1="0" y1="0" x2="1" y2="1">
					<stop offset="0%" stopColor="#eef3ff" />
					<stop offset="50%" stopColor="#f6f7f9" />
					<stop offset="100%" stopColor="#fff6ee" />
				</linearGradient>
				<linearGradient id="sidebar" x1="0" y1="0" x2="0" y2="1">
					<stop offset="0%" stopColor="#0b0f14" />
					<stop offset="100%" stopColor="#151b24" />
				</linearGradient>
				<filter id="soft" x="-10%" y="-10%" width="120%" height="120%">
					<feDropShadow dx="0" dy="18" stdDeviation="24" floodColor="#0b0f14" floodOpacity="0.12" />
				</filter>
			</defs>
			<rect width="1280" height="820" fill="url(#desk)" />

			<g transform="translate(48 40)" filter="url(#soft)">
				<rect width="1184" height="740" rx="20" fill="#ffffff" stroke="#e3e7ec" />
				<rect width="232" height="740" rx="20" fill="url(#sidebar)" />
				<rect x="220" width="964" height="740" fill="#f8f9fb" />
				<rect x="220" width="1" height="740" fill="#e3e7ec" />

				<text x="28" y="48" fill="#fff" fontFamily="Bricolage Grotesque, sans-serif" fontSize="18" fontWeight="700">
					EUP Suite
				</text>
				<text x="28" y="70" fill="rgba(255,255,255,0.45)" fontFamily="Figtree, sans-serif" fontSize="11">
					Company OS
				</text>

				{[
					{ y: 98, w: 176, active: true },
					{ y: 140, w: 152 },
					{ y: 182, w: 148 },
					{ y: 224, w: 160 },
					{ y: 266, w: 140 },
					{ y: 308, w: 156 },
					{ y: 350, w: 132 },
				].map((item, i) => (
					<rect
						key={i}
						x="20"
						y={item.y}
						width={item.w}
						height="28"
						rx="9"
						fill={item.active ? '#146ef5' : 'rgba(255,255,255,0.07)'}
					/>
				))}

				<rect x="248" y="28" width="280" height="14" rx="5" fill="#e3e7ec" />
				<rect x="248" y="52" width="160" height="10" rx="4" fill="#eef1f4" />
				<rect x="1040" y="26" width="116" height="32" rx="16" fill="#146ef5" />

				{[0, 1, 2, 3].map((i) => (
					<g key={i} transform={`translate(${248 + i * 226} 96)`}>
						<rect width="208" height="104" rx="16" fill="#fff" stroke="#e3e7ec" />
						<rect x="18" y="22" width="76" height="8" rx="3" fill="#e3e7ec" />
						<rect x="18" y="44" width="108" height="32" rx="8" fill="#0b0f14" />
						<rect
							x="18"
							y="86"
							width="48"
							height="6"
							rx="3"
							fill={i === 0 ? '#146ef5' : i === 2 ? '#e8873a' : '#e3e7ec'}
						/>
					</g>
				))}

				<g transform="translate(248 224)">
					<rect width="908" height="392" rx="16" fill="#fff" stroke="#e3e7ec" />
					<rect width="908" height="48" fill="#f3f5f8" />
					<rect x="22" y="18" width="90" height="12" rx="4" fill="#c9d0d9" />
					<rect x="130" y="18" width="70" height="12" rx="4" fill="#dde2e8" />
					{[0, 1, 2, 3, 4].map((i) => (
						<g key={i} transform={`translate(0 ${62 + i * 58})`}>
							<rect x="22" y="10" width="140" height="12" rx="4" fill="#1c2430" opacity="0.88" />
							<rect x="200" y="10" width="200" height="12" rx="4" fill="#5b6573" opacity="0.28" />
							<rect
								x="480"
								y="4"
								width="96"
								height="26"
								rx="13"
								fill={i % 2 ? '#e8f1ff' : '#fff1e4'}
							/>
							<rect x="700" y="10" width="140" height="12" rx="4" fill="#0b57d0" opacity="0.65" />
						</g>
					))}
				</g>

				<g transform="translate(248 640)">
					<rect width="908" height="84" rx="16" fill="#0b0f14" />
					<rect x="28" y="24" width="120" height="8" rx="3" fill="#146ef5" />
					<rect x="28" y="44" width="460" height="16" rx="5" fill="rgba(255,255,255,0.85)" />
					<rect x="760" y="26" width="120" height="32" rx="16" fill="#146ef5" />
				</g>
			</g>
		</svg>
	);
}
