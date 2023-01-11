/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Workhistory of contact table component
 */

import React from 'react';
import _ from 'lodash';
import { Button, Space, Table } from 'antd';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';

import QueryBoundary from 'components/QueryBoundary/QueryBoundary';
import SelfLinkTable from 'components/Widget/SelfLinkTable';
import useAccountsByContact, { IContactAccountRelation } from 'hooks/useAccountsByContact';
import { Date, Email, Phone } from 'components/Widget';
import { ENTITY } from 'utils/constants';
import { sorter } from 'utils/common';

interface IProps {
	contactId?: number;
}

const WorkHistory: React.FC<IProps> = (props) => {
	const { contactId } = props;
	const workHistoryResult = useAccountsByContact(contactId);
	const { data } = workHistoryResult;

	const handleKey = (record: IContactAccountRelation) => {
		return _.join([record?.company?.id, record?.startdate], '');
	};

	const columns = [
		{
			title: 'Company',
			dataIndex: ['account', 'name'],
			key: 'account.id',
			width: 150,
			fixed: 'left' as const,
			sorter: sorter.text('account.name'),
			render: (__: string, record: IContactAccountRelation) => (
				<SelfLinkTable entityId={record?.company?.id} entity={ENTITY.account.name} detailViewVisibility>
					{record?.company?.name}
				</SelfLinkTable>
			),
		},
		{
			title: 'Work Email',
			dataIndex: 'workemail',
			key: 'workemail',
			width: 150,
			sorter: sorter.text('workemail'),
			render: (__: string, record: IContactAccountRelation) => (
				<Email value={record?.workemail} entityname={ENTITY.contact.name} entityid={record?.contactid} />
			),
		},
		{
			title: 'Supervisor',
			dataIndex: ['supervisor', 'fullname'],
			key: 'supervisor.id',
			width: 150,
			sorter: sorter.text('supervisor.fullname'),
			render: (__: string, record: IContactAccountRelation) => (
				<SelfLinkTable entity={ENTITY.contact.name} entityId={record?.supervisor?.id} detailViewVisibility>
					{record?.supervisor?.fullname}
				</SelfLinkTable>
			),
		},
		{
			title: 'Work Phone',
			dataIndex: 'workphone',
			key: 'workphone',
			width: 150,
			sorter: sorter.text('workphone'),
			render: (__: string, record: IContactAccountRelation) => <Phone value={record?.workphone ?? undefined} />,
		},
		{
			title: 'Job Title',
			dataIndex: 'jobtitle',
			key: 'jobtitle',
			width: 150,
			sorter: sorter.text('jobtitle'),
		},
		{
			title: 'Start Date',
			dataIndex: 'startdate',
			key: 'startdate',
			width: 150,
			sorter: sorter.date('startdate'),
			render: (startdate: string) => <Date value={startdate} />,
		},
		{
			title: 'End Date',
			dataIndex: 'enddate',
			key: 'enddate',
			width: 150,
			sorter: sorter.date('enddate'),
			render: (enddate: string) => <Date value={enddate} />,
		},
		{
			title: 'Present',
			dataIndex: 'present',
			key: 'present',
			width: 150,
			sorter: sorter.date('enddate'),
			render: (present: boolean) => (present ? 'Yes' : 'No'),
		},
		{
			title: 'Actions',
			dataIndex: ['account', 'id'],
			key: 'contactid',
			width: 100,
			fixed: 'right' as const,
			render: () => (
				<Space size='middle'>
					<Button type='text' shape='circle' onClick={() => null}>
						<EditOutlined />
					</Button>
					<Button type='text' shape='circle' onClick={() => null}>
						<DeleteOutlined />
					</Button>
				</Space>
			),
		},
	];

	return (
		<QueryBoundary {...workHistoryResult}>
			<Table
				style={{ overflow: 'auto' }}
				dataSource={data}
				pagination={false}
				columns={columns}
				rowKey={(record) => handleKey(record)}
			/>
		</QueryBoundary>
	);
};

export default WorkHistory;
