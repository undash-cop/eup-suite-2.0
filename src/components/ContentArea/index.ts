import { connect } from 'kea';
import AppLogic from '../../logic/AppLogic';
import NavigationLogic from '../../logic/NavigationLogic';

import ContentArea from './ContentArea';

const selectors = connect({
	values: [AppLogic, ['basePath', 'accessableFeatures', 'landingPage', 'brandName'], NavigationLogic, ['collapsed']],
	actions: [NavigationLogic, ['setNavigationKeys']],
});

export default selectors(ContentArea) as any;
