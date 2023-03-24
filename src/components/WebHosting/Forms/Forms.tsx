/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description  renders the Web Hosting Forms component
 */

import React from 'react';
import { Space, Empty, Row, Col, Card, Descriptions, Table } from 'antd';
import _ from 'lodash';
import useForms from 'hooks/useForms';
import QueryBoundary from 'app-ui/components/QueryBoundary/QueryBoundary';
import { EditOutlined, EllipsisOutlined, SettingOutlined } from '@ant-design/icons';
import { getOwnerName } from 'app-ui/utils/common';

const { Meta } = Card;

const Forms: React.FC = () => {
	const formsResult = useForms();

	if (_.isEmpty(formsResult)) {
		return (
			<Space direction='vertical'>
				<Empty description='No Forms present' />
			</Space>
		);
	}

	const columns = [
		{
			title: 'Name',
			dataIndex: 'name',
			key: 'name',
		},
		{
			title: 'Required',
			dataIndex: 'isrequired',
			key: 'isrequired',
			render: (val: boolean) => (val ? 'Yes' : 'No'),
		},
		{
			title: 'Published',
			dataIndex: 'published',
			key: 'published',
			render: (val: boolean) => (val ? 'Yes' : 'No'),
		},
		{
			title: 'Default',
			dataIndex: 'default',
			key: 'default',
		},
	];

	return (
		<QueryBoundary {...formsResult}>
			<Row>
				{_.map(formsResult.data, (form) => (
					<Col key={form.id} span={12} style={{ padding: 10 }}>
						<Card
							style={{ width: '100%', marginTop: 16 }}
							actions={[
								<SettingOutlined key='setting' />,
								<EditOutlined key='edit' />,
								<EllipsisOutlined key='ellipsis' />,
							]}
						>
							<Descriptions title={form?.title} column={1}>
								<Descriptions.Item label='Create On'>{form.dateadded}</Descriptions.Item>
								<Descriptions.Item label='Create By'>
									{getOwnerName({ email: form?.createdby } as any)}
								</Descriptions.Item>
								<Descriptions.Item label='Last Updated'>{form.lastupdated}</Descriptions.Item>
								<Descriptions.Item label='Publish Status'>
									{form.ispublished ? 'Yes' : 'No'}
								</Descriptions.Item>
								<Descriptions.Item label='Remark'> None </Descriptions.Item>
							</Descriptions>
							<Meta description='Fields:' />
							<Table
								dataSource={form.fields}
								rowKey={'name'}
								columns={columns}
								pagination={false}
								size={'small'}
							/>
						</Card>
					</Col>
				))}
			</Row>
		</QueryBoundary>
	);
};

export default Forms;
