/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Contact Page
 */

import React, { useState } from 'react';
// import _ from 'lodash';
import PageHeader from 'app-ui/lib/antd/PageHeader';
import { Row, Col } from 'antd';
import { useParams } from 'react-router-dom';

import QueryBoundary from 'components/QueryBoundary/QueryBoundary';
import Profile from 'components/CRM/Contacts/Profile';
import useContact from 'hooks/useContact';
import Summary from 'app-ui/components/CRM/Contacts/Summary';

const Contact: React.FC = () => {
	const { id } = useParams<Record<'id', string>>();
	const [accountId, setAccountId] = useState(0);

	const contactResults = useContact(Number(id));
	const { data } = contactResults;

	// const {
	// 	data: accounts,
	// 	isFetching,
	// 	isLoading,
	// } = useAccountsByContact(data?.id, {
	// 	onSuccess: (results) => setAccountId(_.first(results)?.account.id ?? ''),
	// });

	return (
		<PageHeader title='Contacts'>
			<QueryBoundary {...contactResults}>
				<Row gutter={12} wrap={false}>
					<Col flex='353px'>
						<Profile
							data={data}
							accountId={accountId}
							// accounts={accounts}
							isFetching={contactResults.isFetching}
							isLoading={contactResults.isLoading}
							onAccountIdChange={setAccountId}
						/>
					</Col>
					<Col flex='auto' className='summary-col'>
						<Summary
							data={data as any}
							accountId={accountId}
							// accounts={accounts}
						/>
					</Col>
				</Row>
			</QueryBoundary>
		</PageHeader>
	);
};

export default Contact;
