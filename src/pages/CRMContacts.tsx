/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Contacts Component
 */

import React from 'react';

import ContactsComponent from 'app-ui/components/CRM/Contacts/Contacts';
import ModulePageHeader from 'components/common/ModulePageHeader';
import { MODULE_BREADCRUMBS } from 'config/breadcrumbConfig';

const CRMContacts = () => (
	<ModulePageHeader
		title='Contacts'
		subTitle='Manage relationships and communication history'
		breadcrumb={MODULE_BREADCRUMBS.crmContacts}
	>
		<ContactsComponent />
	</ModulePageHeader>
);

export default CRMContacts;
