/**
 * @author Karthik <karthik.x@314ecorp.com>
 * @description Entry
 */

import React, { useEffect } from 'react';
import { message, notification, Modal } from 'antd';
import { useValues } from 'kea';

import 'styles/antd.less';
import 'styles/style.css';
import AppEvents, { Events } from 'utils/AppEvents';
import appLogic from 'app-ui/logic/AppLogic';
import lazy from './LazyComponent';
import withProviders from './withProviders';

const SecureApp = lazy(() => import('../App/SecureApp'));

const App: React.FC = () => {
	const { brandName } = useValues(appLogic);

	useEffect(() => {
		document.title = brandName;
	}, [brandName]);

	useEffect(() => {
		message.config({
			top: 50,
			duration: 2,
			maxCount: 1,
		});
		AppEvents.subscribe(Events.Loading, message.loading);
		AppEvents.subscribe(Events.Warn, message.warn);
		AppEvents.subscribe(Events.Info, message.info);
		AppEvents.subscribe(Events.Success, message.success);
		AppEvents.subscribe(Events.Error, message.error);

		AppEvents.subscribe(Events.N_Success, notification.success);
		AppEvents.subscribe(Events.N_Error, notification.error);
		AppEvents.subscribe(Events.N_Info, notification.info);
		AppEvents.subscribe(Events.N_Warn, notification.warn);

		AppEvents.subscribe(Events.MO_Success, Modal.success);
		AppEvents.subscribe(Events.MO_Error, Modal.error);
		AppEvents.subscribe(Events.MO_Info, Modal.info);
		AppEvents.subscribe(Events.MO_Warn, Modal.warn);
	}, []);

	const app = <SecureApp />;
	return app;
};

export default withProviders(App);
