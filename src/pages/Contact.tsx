/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Contact detail page
 */

import React, { useState } from 'react';
import { Row, Col } from 'antd';
import { useParams } from 'react-router-dom';

import QueryBoundary from 'components/QueryBoundary/QueryBoundary';
import Profile from 'components/CRM/Contacts/Profile';
import useContact from 'hooks/useContact';
import Summary from 'app-ui/components/CRM/Contacts/Summary';
import ModulePageHeader from 'components/common/ModulePageHeader';
import { contactDetailBreadcrumb } from 'config/breadcrumbConfig';

const Contact: React.FC = () => {
	const { id } = useParams<Record<'id', string>>();
	const [accountId, setAccountId] = useState(0);

	const contactResults = useContact(Number(id));
	const { data } = contactResults;
	const displayName = data?.fullname || 'Contact';

	return (
		<div className='eup-contact-detail'>
			<ModulePageHeader
				title={displayName}
				subTitle={data?.email1 || data?.phone1 || 'Contact profile and activity'}
				breadcrumb={contactDetailBreadcrumb(displayName)}
			>
				<QueryBoundary {...contactResults}>
					<Row gutter={[16, 16]}>
						<Col xs={24} xl={8}>
							<Profile
								data={data}
								accountId={accountId}
								isFetching={contactResults.isFetching}
								isLoading={contactResults.isLoading}
								onAccountIdChange={setAccountId}
							/>
						</Col>
						<Col xs={24} xl={16} className='summary-col'>
							<Summary data={data as Contact} accountId={accountId} />
						</Col>
					</Row>
				</QueryBoundary>
			</ModulePageHeader>
		</div>
	);
};

export default Contact;
