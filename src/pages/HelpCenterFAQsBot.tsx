/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Help Center FAQs Bot Component
 */

import React from 'react';
import PageHeader from 'app-ui/lib/antd/PageHeader';
import { Card } from 'antd';

import FAQsBotComponent from 'app-ui/components/HelpCenter/FAQsBots/FAQsBots';
/**
 * Help Center FAQs Bot component
 */
const HelpCenterFAQsBot = () => {
	return (
		<PageHeader title='FAQs Bots'>
			<Card style={{ alignItems: 'center', textAlign: 'center' }}>
				<FAQsBotComponent />
			</Card>
		</PageHeader>
	);
};

export default HelpCenterFAQsBot;
