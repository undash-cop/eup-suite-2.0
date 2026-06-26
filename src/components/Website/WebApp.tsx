import React from 'react';
import AppContentArea from 'components/Website/AppContentArea';
import WebHeader from 'components/Website/WebHeader';
import WebFooter from 'components/Website/WebFooter';

const WebApp: React.FC = () => {
	return (
		<React.Suspense fallback={<div className='product-site__loading'>Loading…</div>}>
			<div className='product-site product-site__layout'>
				<WebHeader />
				<main className='product-site__main'>
					<AppContentArea />
				</main>
				<WebFooter />
			</div>
		</React.Suspense>
	);
};

export default WebApp;
