/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description  renders the Web Hosting Forms component
 */

import React from 'react';
import { Space, Empty, Row, Col, Card, Descriptions, Table, Switch } from 'antd';
import _ from 'lodash';
import { useQueryClient } from 'react-query';
import useForms, { CACHE_KEY_FORMS } from 'hooks/useForms';
import useUpdateForm from 'hooks/useUpdateForm';
import QueryBoundary from 'app-ui/components/QueryBoundary/QueryBoundary';
import { EditOutlined, EllipsisOutlined, SettingOutlined } from '@ant-design/icons';
import { getOwnerName } from 'app-ui/utils/common';
import type { Forms as FormRecord } from 'client/api';

const { Meta } = Card;

const Forms: React.FC = () => {
	const queryClient = useQueryClient();
	const formsResult = useForms();
	const updateForm = useUpdateForm();

	const handlePublishChange = (form: FormRecord, ispublished: boolean) => {
		if (!form.id) {
			return;
		}
		updateForm.mutate(
			{
				formId: form.id,
				payload: {
					title: form.title,
					fields: form.fields,
					companyid: form.companyid,
					ispublished: ispublished,
				},
			},
			{
				onSuccess: () => {
					void queryClient.invalidateQueries(CACHE_KEY_FORMS);
				},
			},
		);
	};

	if (_.isEmpty(formsResult.data)) {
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
									<Switch
										checked={!!form.ispublished}
										disabled={!form.id || updateForm.isLoading}
										onChange={(checked) => handlePublishChange(form, checked)}
									/>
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
