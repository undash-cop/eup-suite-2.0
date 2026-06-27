import React, { useState } from 'react';
import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';
import { Table, Button, Space, Modal, Form, Input, Empty } from 'antd';
import { generatePath, useNavigate } from 'react-router';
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
	const [form] = Form.useForm();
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
			title: 'Actions',
			dataIndex: 'id',
			key: 'actions',
			width: 120,
			render: (__: string, value: Record<string, any>) => (
				<Space size='small'>
					<Button type='text' icon={<EditOutlined />} onClick={() => handleEdit(value)} />
					<Button type='text' danger icon={<DeleteOutlined />} onClick={() => handleDelete(value)} />
				</Space>
			),
		},
	];

	const teams = groupResult.data ?? [];

	return (
		<QueryBoundary {...groupResult}>
			<div className='eup-module__toolbar'>
				<div>
					<p className='eup-module__toolbar-title'>{teams.length} teams</p>
					<p className='eup-module__toolbar-meta'>Organize members into permission groups</p>
				</div>
				<Button type='primary' icon={<PlusOutlined />} onClick={handleClick}>
					Add team
				</Button>
			</div>

			<Table
				className='eup-admin-table'
				dataSource={teams}
				pagination={{ pageSize: 20, showSizeChanger: false, hideOnSinglePage: true }}
				columns={columns}
				rowKey='name'
				locale={{
					emptyText: (
						<div className='eup-module__empty'>
							<Empty description='No teams yet' />
						</div>
					),
				}}
			/>
			<Modal
				open={visible}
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
