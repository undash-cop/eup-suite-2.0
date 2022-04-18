import { connect } from 'kea';
import ErrorBoundary from './ErrorBoundary';
import appLogic from 'logics/appLogic';

const logic = connect({
	values: [appLogic, ['error', 'brandName']],
	actions: [appLogic, ['setError']],
});

export default logic(ErrorBoundary) as any;
