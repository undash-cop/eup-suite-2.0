/**
 * @author Harish.R <harish.r@undash-cop.com>
 * @description container to app
 */
import { connect } from 'kea';
import App from './App';
import AppLogic from 'logics/appLogic';

const selectors = connect({
	values: [AppLogic, ['loading', 'error', 'hasManageAccess', 'launchedFromEpic', 'brandName']],
	actions: [AppLogic, ['syncAppData']],
});
export default selectors(App);
