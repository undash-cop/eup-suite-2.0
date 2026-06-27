/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description  renders the Web Hosting Forms component
 */

import React from 'react';
import { Empty, Row, Col, Card, Descriptions, Table, Switch, Tag } from 'antd';
import _ from 'lodash';
import { useQueryClient } from 'react-query';
import useForms, { CACHE_KEY_FORMS } from 'hooks/useForms';
import useUpdateForm from 'hooks/useUpdateForm';
import QueryBoundary from 'app-ui/components/QueryBoundary/QueryBoundary';
import { getOwnerName } from 'app-ui/utils/common';
import type { Forms as FormRecord } from 'client/api';

const Forms: React.FC = () => {
	const queryClient = useQueryClient();
	const formsResult = useForms();
	const updateForm = useUpdateForm();
	const forms = formsResult.data ?? [];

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

	const columns = [
		{
			title: 'Field',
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
			<div className='eup-module__toolbar'>
				<div>
					<p className='eup-module__toolbar-title'>{forms.length} forms</p>
					<p className='eup-module__toolbar-meta'>Toggle publish status to expose forms publicly</p>
				</div>
			</div>

			{_.isEmpty(forms) ? (
				<div className='eup-module__empty'>
					<Empty description='No forms yet' />
				</div>
			) : (
				<Row gutter={[16, 16]}>
					{_.map(forms, (form) => (
						<Col key={form.id} xs={24} lg={12}>
							<Card
								className='eup-forms__card'
								title={form?.title}
								extra={
									form.ispublished ? (
										<Tag color='success'>Published</Tag>
									) : (
										<Tag>Draft</Tag>
									)
								}
							>
								<Descriptions column={1} size='small' className='eup-forms__meta'>
									<Descriptions.Item label='Created'>{form.dateadded || '—'}</Descriptions.Item>
									<Descriptions.Item label='Created by'>
										{getOwnerName({ email: form?.createdby } as any) || '—'}
									</Descriptions.Item>
									<Descriptions.Item label='Last updated'>{form.lastupdated || '—'}</Descriptions.Item>
									<Descriptions.Item label='Publish'>
										<Switch
											checked={!!form.ispublished}
											disabled={!form.id || updateForm.isLoading}
											onChange={(checked) => handlePublishChange(form, checked)}
										/>
									</Descriptions.Item>
								</Descriptions>
								<p className='eup-forms__fields-label'>Fields</p>
								<Table
									className='eup-forms__fields-table'
									dataSource={form.fields}
									rowKey='name'
									columns={columns}
									pagination={false}
									size='small'
								/>
							</Card>
						</Col>
					))}
				</Row>
			)}
		</QueryBoundary>
	);
};

export default Forms;
