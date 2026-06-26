import React from 'react';

import productConfig from 'config/productConfig';

const ProductFeatures: React.FC = () => {
	return (
		<div className='product-site'>
			<section className='product-site__page-hero'>
				<p className='product-site__eyebrow'>Capabilities</p>
				<h1>Modules included in EUP Suite</h1>
				<p>Every plan includes the shipped modules below — no add-on maze, no shelfware.</p>
			</section>

			<section className='product-site__section product-site__section--tight-top'>
				<div className='product-site__feature-list'>
					{productConfig.features.map((feature, index) => (
						<article className='product-site__feature-row' key={feature.key}>
							<span className='product-site__feature-index'>{String(index + 1).padStart(2, '0')}</span>
							<div>
								<h2>{feature.title}</h2>
								<p>{feature.description}</p>
							</div>
						</article>
					))}
				</div>
			</section>
		</div>
	);
};

export default ProductFeatures;
