/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description CRM Contacts list
 */

import React, { useMemo, useState } from 'react';
import { Empty, Input, Table, Typography } from 'antd';
import _ from 'lodash';
import { ColumnsType } from 'antd/es/table';
import { Link } from 'react-router-dom';
import { generatePath } from 'react-router';
import { SearchOutlined } from '@ant-design/icons';

import { sorter } from 'utils/common';
import useContacts from 'hooks/useContacts';
import QueryBoundary from 'app-ui/components/QueryBoundary/QueryBoundary';
import { ENTITY } from 'app-ui/utils/constants';

const { Text } = Typography;

const Contacts: React.FC = () => {
	const [search, setSearch] = useState('');
	const contactResult = useContacts();
	const { data } = contactResult;

	const filteredContacts = useMemo(() => {
		const rows = data ?? [];
		const query = search.trim().toLowerCase();
		if (!query) {
			return rows;
		}
		return _.filter(rows, (contact) => {
			const haystack = [
				contact.fullname,
				contact.firstname,
				contact.lastname,
				contact.email1,
				contact.phone1,
				contact.status,
				_.get(contact, 'company.name'),
				contact.owner,
			]
				.filter(Boolean)
				.join(' ')
				.toLowerCase();
			return haystack.includes(query);
		});
	}, [data, search]);

	const columns: ColumnsType<Contact> = [
		{
			title: 'Contact',
			dataIndex: 'fullname',
			key: 'fullname',
			width: 220,
			fixed: 'left',
			render: (__: string, value: Contact) => (
				<Link to={generatePath(ENTITY.contact.url, { id: String(value.id) })} className='eup-contacts-name'>
					{value?.fullname || `${value?.firstname ?? ''} ${value?.lastname ?? ''}`.trim()}
				</Link>
			),
			sorter: sorter.text('fullname'),
		},
		{
			title: 'Company',
			dataIndex: 'company',
			key: 'company',
			width: 180,
			render: (__: string, value: Contact) => _.get(value, 'company.name', '—'),
		},
		{
			title: 'Status',
			dataIndex: 'status',
			key: 'status',
			width: 120,
			render: (status: string) => (status ? <span className='eup-contacts-status'>{status}</span> : '—'),
		},
		{
			title: 'Email',
			dataIndex: 'email1',
			key: 'email1',
			width: 220,
			render: (email: string) =>
				email ? (
					<a href={`mailto:${email}`}>
						<Text ellipsis>{email}</Text>
					</a>
				) : (
					'—'
				),
		},
		{
			title: 'Phone',
			dataIndex: 'phone1',
			key: 'phone1',
			width: 160,
			render: (phone: string) => (phone ? <a href={`tel:${phone}`}>{phone}</a> : '—'),
		},
		{
			title: 'Owner',
			dataIndex: 'owner',
			key: 'owner',
			width: 140,
			render: (owner: string) => owner || '—',
		},
		{
			title: 'Added',
			dataIndex: 'dateadded',
			key: 'dateadded',
			width: 140,
			sorter: sorter.text('dateadded'),
		},
	];

	return (
		<QueryBoundary {...contactResult}>
			<div className='eup-module__toolbar'>
				<div>
					<p className='eup-module__toolbar-title'>{filteredContacts.length} contacts</p>
					<p className='eup-module__toolbar-meta'>Search by name, company, email, or status</p>
				</div>
				<Input
					className='eup-module__search'
					allowClear
					prefix={<SearchOutlined style={{ color: '#94a3b8' }} />}
					placeholder='Search contacts…'
					value={search}
					onChange={(event) => setSearch(event.target.value)}
				/>
			</div>

			<Table
				className='eup-contacts-table'
				dataSource={filteredContacts}
				pagination={{ pageSize: 20, showSizeChanger: false, hideOnSinglePage: true }}
				columns={columns}
				rowKey='id'
				scroll={{ x: 980 }}
				locale={{
					emptyText: (
						<div className='eup-module__empty'>
							<Empty description={search ? 'No contacts match your search' : 'No contacts yet'} />
						</div>
					),
				}}
			/>
		</QueryBoundary>
	);
};

export default Contacts;
