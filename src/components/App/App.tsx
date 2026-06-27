/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Entry
 */

import React, { useEffect } from 'react';
import { message, notification, Modal } from 'antd';
import { useValues } from 'kea';

import 'antd/dist/reset.css';
import 'styles/antd.less';
import 'styles/admin-modules.less';
import 'styles/style.css';
import EventBus, { Events } from 'utils/EventBus';
import appLogic from 'logics/appLogic';
import SecureApp from './SecureApp';
import withProviders from './withProviders';

const App: React.FC = () => {
	const { brandName } = useValues(appLogic);

	useEffect(() => {
		document.title = brandName;
	}, [brandName]);

	useEffect(() => {
		message.config({ top: 50, duration: 2, maxCount: 1 });

		// Message
		EventBus.subscribe(Events.Loading, message.loading);
		EventBus.subscribe(Events.Warn, message.warning);
		EventBus.subscribe(Events.Info, message.info);
		EventBus.subscribe(Events.Success, message.success);
		EventBus.subscribe(Events.Error, message.error);

		// Notification
		EventBus.subscribe(Events.N_Success, notification.success);
		EventBus.subscribe(Events.N_Error, notification.error);
		EventBus.subscribe(Events.N_Info, notification.info);
		EventBus.subscribe(Events.N_Warn, notification.warning);

		// Modal
		EventBus.subscribe(Events.M_Success, Modal.success);
		EventBus.subscribe(Events.M_Error, Modal.error);
		EventBus.subscribe(Events.M_Info, Modal.info);
		EventBus.subscribe(Events.M_Warn, Modal.warning);
	}, []);

	return <SecureApp />;
};

export default withProviders(App);
