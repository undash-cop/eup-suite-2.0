/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Web Hosting Forms Component
 */

import React from 'react';

import FormsComponent from 'app-ui/components/WebHosting/Forms/Forms';
import ModulePageHeader from 'components/common/ModulePageHeader';
import { MODULE_BREADCRUMBS } from 'config/breadcrumbConfig';

const WebHostingForms = () => (
	<ModulePageHeader
		title='Forms & Responses'
		subTitle='Publish forms and review field definitions'
		breadcrumb={MODULE_BREADCRUMBS.forms}
		shellClassName='eup-forms'
	>
		<FormsComponent />
	</ModulePageHeader>
);

export default WebHostingForms;
