/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Contacts Component
 */

import React from 'react';
import PageHeader from 'app-ui/lib/antd/PageHeader';
import { Card } from 'antd';

import ContactsComponent from 'app-ui/components/CRM/Contacts/Contacts';
/**
 * Contacts component
 */
const CRMContacts = () => {
	return (
		<PageHeader title='Contacts'>
			<Card style={{ alignItems: 'center', textAlign: 'center' }}>
				<ContactsComponent />
			</Card>
		</PageHeader>
	);
};

export default CRMContacts;
