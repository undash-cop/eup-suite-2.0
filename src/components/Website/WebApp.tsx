import React from 'react';
import { Layout } from 'antd';
import AppContentArea from 'components/Website/AppContentArea';
import WebHeader from 'components/Website/WebHeader';
import WebFooter from 'components/Website/WebFooter';

const WebApp: React.FC = () => {
	return (
		<React.Suspense fallback={<h1>Taking longer than expected</h1>}>
			<Layout>
				<WebHeader />
				<Layout.Content style={{paddingTop: 0 }}>
					<AppContentArea />
				</Layout.Content>
				<WebFooter />
			</Layout>
		</React.Suspense>
	);
};

export default WebApp;
