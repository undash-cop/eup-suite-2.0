import React from 'react';
import { Link } from 'react-router-dom';

import productConfig, { getSalesMailto } from 'config/productConfig';
import { createPath } from 'utils/url';

const adminLoginPath = createPath('/ui');

const ProductPricing: React.FC = () => {
	return (
		<>
			<section className='product-site__page-hero'>
				<p className='product-site__eyebrow'>Pricing</p>
				<h1>Plans sized for your team</h1>
				<p>Transparent tiers with sales-led quotes — so you only pay for the rollout you need.</p>
			</section>

			<section className='product-site__section product-site__section--tight-top'>
				<div className='product-site__pricing-grid'>
					{productConfig.pricingTiers.map((tier) => (
						<article
							className={`product-site__pricing-card${tier.highlighted ? ' product-site__pricing-card--highlighted' : ''}`}
							key={tier.key}
						>
							{tier.highlighted && <span className='product-site__pricing-badge'>Recommended</span>}
							<h2>{tier.name}</h2>
							<p className='product-site__pricing-desc'>{tier.description}</p>
							<p className='product-site__pricing-price'>Custom quote</p>
							<ul className='product-site__pricing-features'>
								{tier.features.map((feature) => (
									<li key={feature}>{feature}</li>
								))}
							</ul>
							<div className='product-site__pricing-actions'>
								<a href={getSalesMailto(tier.name)} className='product-site__btn product-site__btn--primary product-site__btn--block'>
									Contact sales
								</a>
								<Link to={adminLoginPath} className='product-site__btn product-site__btn--secondary product-site__btn--block'>
									Login
								</Link>
							</div>
						</article>
					))}
				</div>
			</section>
		</>
	);
};

export default ProductPricing;
