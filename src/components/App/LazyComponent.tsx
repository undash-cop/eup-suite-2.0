/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Lazy Component
 */

import React from 'react';

type TFactory = () => Promise<{
	default: React.ComponentType<unknown>;
}>;

const lazy = (factory: TFactory): React.FC => {
	const Component = React.lazy(factory);

	const LazyComponent: React.FC = (props) => {
		return (
			<React.Suspense fallback={'Taking longer than expected...'}>
				<Component {...props} />
			</React.Suspense>
		);
	};

	return LazyComponent;
};

export default lazy;
