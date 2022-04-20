import React, { useState } from 'react';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';
import { Table, Button, Space, Modal, Form, Input, Row, Col } from 'antd';
import { generatePath, useNavigate } from 'react-router';
import { useForm } from 'antd/lib/form/Form';
import { useQueryClient } from 'react-query';

import QueryBoundary from 'app-ui/components/QueryBoundary/QueryBoundary';
import useCreateGroup from 'hooks/useCreateGroup';
import useDeleteGroup from 'hooks/useDeleteGroup';
import useGroups, { CACHE_KEY_GROUPS } from 'hooks/useGroups';
import { SETTINGS_PATH } from 'app-ui/utils/constants';
import { sorter } from 'utils/common';

interface IFormData {
	name: string;
}

const Teams: React.FC = () => {
	const queryClient = useQueryClient();
	const [visible, setVisible] = useState(false);
	const [form] = useForm();
	const navigate = useNavigate();
	const createGroup = useCreateGroup();
	const deleteGroup = useDeleteGroup();
	const groupResult = useGroups();

	const handleEdit = (record: Record<string, any>) => {
		navigate(generatePath(SETTINGS_PATH.edit_team.url, { teamName: record.name }));
	};

	const handleDelete = (record: Record<string, any>) => {
		Modal.confirm({
			title: 'Warning',
			content: <p>{`Are you sure you want to delete ${record.name} ?`}</p>,
			onOk: async () => {
				const payload = { name: record.name };
				await deleteGroup.mutateAsync(payload, {
					onSuccess: () => {
						void queryClient.invalidateQueries(CACHE_KEY_GROUPS);
					},
				});
			},
		});
	};

	const handleCancel = () => {
		form.resetFields();
		setVisible(false);
	};

	const handleClick = () => {
		setVisible(true);
	};

	const handleSubmit = (value: IFormData) => {
		createGroup.mutate(value, {
			onSuccess: () => {
				navigate(generatePath(SETTINGS_PATH.edit_team.url, { teamName: value.name }));
				setVisible(false);
			},
		});
	};

	const columns = [
		{
			title: 'Teams',
			dataIndex: 'name',
			key: 'name',
			width: '50%',
			sorter: sorter.text('name'),
			render: (name: string) => (
				<Link to={generatePath(SETTINGS_PATH.edit_team.url, { teamName: name })}>{name}</Link>
			),
		},
		{
			title: 'Members',
			dataIndex: 'users',
			key: 'users',
			width: '30%',
		},
		{
			title: 'Edit/Delete',
			dataIndex: 'id',
			key: 'id',
			width: '20%',
			sorter: sorter.number('users'),
			render: (__: string, value: Record<string, any>) => (
				<Space>
					<Button className={'ant-btn-icon'} shape={'circle'} onClick={() => handleEdit(value)}>
						<EditOutlined />
					</Button>
					<Button className={'ant-btn-icon'} shape={'circle'} onClick={() => handleDelete(value)}>
						<DeleteOutlined />
					</Button>
				</Space>
			),
		},
	];

	return (
		<QueryBoundary {...groupResult}>
			<Row>
				<Col xs={24} md={24} lg={24}>
					<Table
						className='margin-left'
						title={() => (
							<div style={{ display: 'flex', justifyContent: 'flex-end' }}>
								<Button onClick={handleClick}>Add +</Button>
							</div>
						)}
						dataSource={groupResult.data}
						pagination={false}
						columns={columns}
						rowKey={'name'}
					/>
				</Col>
			</Row>
			<Modal
				visible={visible}
				okText={'Add'}
				title='Add New Team'
				okButtonProps={{ loading: createGroup.isLoading }}
				onOk={form.submit}
				onCancel={handleCancel}
			>
				<Form form={form} layout='vertical' onFinish={handleSubmit}>
					<Form.Item name={'name'} rules={[{ required: true }]}>
						<Input placeholder='Name of the new team' />
					</Form.Item>
				</Form>
			</Modal>
		</QueryBoundary>
	);
};

export default Teams;
