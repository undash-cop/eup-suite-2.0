/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Entry
 */

import React, { useEffect } from 'react';
import { message, notification, Modal } from 'antd';
import { useValues } from 'kea';

import 'styles/website/bootstrap.min.css';
import 'styles/website/boxicon.min.css';
import 'styles/website/templatemo.min.css';

import EventBus, { Events } from 'utils/EventBus';
import appLogic from 'logics/appLogic';
import withProviders from '../App/withProviders';
import { detachedAppLoader } from 'app-ui/utils/common';
import WebApp from 'components/Website/WebApp';


const AppSite: React.FC = () => {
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
	 detachedAppLoader();
	 return <WebApp />;
};

export default withProviders(AppSite);
