import React from 'react';
import { Link } from 'react-router-dom';

import productConfig, { getSalesMailto } from 'config/productConfig';
import { createPath } from 'utils/url';

const adminLoginPath = createPath('/ui');

const highlights = [
	{ value: '6', label: 'Core modules shipped' },
	{ value: '1', label: 'Unified workspace' },
	{ value: 'SSO', label: 'Enterprise authentication' },
];

const ProductHome: React.FC = () => {
	return (
		<>
			<section className='product-site__hero'>
				<div className='product-site__hero-inner'>
					<p className='product-site__eyebrow'>Operations platform for SMBs</p>
					<h1 className='product-site__hero-title'>{productConfig.productName}</h1>
					<p className='product-site__hero-text'>{productConfig.heroDescription}</p>
					<div className='product-site__hero-actions'>
						<Link to={adminLoginPath} className='product-site__btn product-site__btn--primary'>
							Login
						</Link>
						<a href={getSalesMailto()} className='product-site__btn product-site__btn--secondary'>
							Contact sales
						</a>
						<Link to='/features' className='product-site__btn product-site__btn--secondary'>
							Explore features
						</Link>
					</div>
					<dl className='product-site__stats'>
						{highlights.map((item) => (
							<div className='product-site__stat' key={item.label}>
								<dt>{item.value}</dt>
								<dd>{item.label}</dd>
							</div>
						))}
					</dl>
				</div>
			</section>

			<section className='product-site__section'>
				<p className='product-site__eyebrow product-site__eyebrow--center'>Platform</p>
				<h2 className='product-site__section-title'>One system for daily operations</h2>
				<p className='product-site__section-subtitle'>{productConfig.tagline}</p>
				<div className='product-site__feature-grid'>
					{productConfig.features.map((feature) => (
						<article className='product-site__feature-card' key={feature.key}>
							<h3>{feature.title}</h3>
							<p>{feature.description}</p>
						</article>
					))}
				</div>
			</section>

			<section className='product-site__cta product-site__cta--light'>
				<div className='product-site__cta-inner'>
					<h2>Plan your rollout with our team</h2>
					<p>
						Get pricing, onboarding guidance, and a walkthrough of the modules your organization needs
						today.
					</p>
					<div className='product-site__hero-actions'>
						<Link to='/pricing' className='product-site__btn product-site__btn--primary'>
							View pricing
						</Link>
						<Link to={adminLoginPath} className='product-site__btn product-site__btn--secondary'>
							Login
						</Link>
						<a href={getSalesMailto()} className='product-site__btn product-site__btn--secondary'>
							Talk to sales
						</a>
					</div>
				</div>
			</section>
		</>
	);
};

export default ProductHome;
