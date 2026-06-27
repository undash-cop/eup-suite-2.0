import React, { useState } from 'react';
import _ from 'lodash';
import { CloseOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import { Table, Button, Tag, Modal, Space, Form, Empty } from 'antd';
import { useQueryClient } from 'react-query';

import QueryBoundary from 'app-ui/components/QueryBoundary/QueryBoundary';
import UserForm from './UserForm';
import useKeycloakUsers, { CACHE_KEY_ALL_USERS } from 'hooks/useUsers';
// import useTeams from 'hooks/useTeams';
import useAddNewUserToGroups from 'hooks/useAddNewUserToGroups';
import useUpdateUserGroups from 'hooks/useUpdateUserGroups';
import useUpdateUserInfo from 'hooks/useUpdateUserInfo';
import { sorter } from 'utils/common';
import { ColumnsType } from 'antd/es/table';

interface IProp {
	teamName?: string;
}

const Users: React.FC<IProp> = ({ teamName }) => {
	const queryClient = useQueryClient();
	const [visible, setVisible] = useState(false);
	const [record, setRecord] = useState<Users>();
	const [form] = Form.useForm();
	const addNewUserToGroups = useAddNewUserToGroups();
	const updateUserGroups = useUpdateUserGroups();
	// const teamResult = useTeams();
	const userResult = useKeycloakUsers();
	const { data } = userResult;
	const updateUserInfo = useUpdateUserInfo();

	const handleEnable = (value: Users) => {
		Modal.confirm({
			title: 'Warning',
			content: `Are you sure you want to remove ${value.firstname}`,
			onOk: async () => {
				return await updateUserInfo.mutateAsync(
					{
						id: value.id,
						payload: { ...value },
					},
					{ onSuccess: () => void queryClient.invalidateQueries(CACHE_KEY_ALL_USERS) },
				);
			},
		});
	};

	const handleSubmit = (value: AccountSetupNS.IUserFormData) => {
		if (!record) {
			const payload = {
				email: value.email,
				teamNames: teamName ? [teamName] : value.team,
				firstName: value.firstName,
				lastName: value.lastName,
			};
			addNewUserToGroups.mutate(payload, {
				onSuccess: () => {
					void queryClient.invalidateQueries(CACHE_KEY_ALL_USERS);
					setVisible(false);
					form.resetFields();
				},
			});
		}

		if (!record?.firstname) return;
		else {
			const info = {
				email: value.email,
				firstName: record.firstname,
				payload: value.team,
			};
			updateUserGroups.mutate(info, {
				onSuccess: () => {
					setVisible(false);
					void queryClient.invalidateQueries(CACHE_KEY_ALL_USERS);
					form.resetFields();
				},
			});
		}
	};

	const handleEdit = (value: Users) => {
		setRecord(value);
		setVisible(true);
	};

	const handleCancel = () => {
		setRecord(undefined);
		setVisible(false);
		form.resetFields();
	};

	const handleClick = () => {
		setRecord(undefined);
		setVisible(true);
	};

	const handleOk = () => {
		form.submit();
	};

	const columns: ColumnsType<Users> = [
		{
			title: 'First Name',
			dataIndex: 'firstname',
			key: 'firstname',
			width: 200,
			render: (__: string, value: Users) => {
				return value.firstname;
			},
			sorter: sorter.text('firstname'),
		},
		{
			title: 'Last Name',
			dataIndex: 'lastname',
			key: 'id',
			width: 200,
			render: (__: string, value: Users) => {
				return value.lastname;
			},
		},
		{
			title: 'Email ID',
			dataIndex: 'email',
			key: 'email',
			width: 200,
			render: (email: string) => <a href={`mailto:${email}`}>{email}</a>,
		},
		{
			title: 'Job Title',
			dataIndex: 'jobtitle',
			key: 'jobtitle',
			width: 200,
			filters: _.map(data, (item) => ({ text: item.jobtitle, value: item.jobtitle })),
			onFilter: (value, user) => _.includes(user.jobtitle, value),
		},
		{
			title: 'Status',
			dataIndex: 'status',
			key: 'status',
			width: 200,
			render: (__: string, value: Users) =>
				value.keycloakhandle ? <Tag color='success'>Joined</Tag> : <Tag color='warning'>Pending</Tag>,
		},
		{
			title: 'Actions',
			dataIndex: 'id',
			key: 'actions',
			width: 120,
			fixed: 'right',
			render: (__: string, value: Users) => (
				<Space size='small'>
					<Button type='text' icon={<EditOutlined />} onClick={() => handleEdit(value)} />
					<Button type='text' danger icon={<CloseOutlined />} onClick={() => handleEnable(value)} />
				</Space>
			),
		},
	];

	const users = data ?? [];

	return (
		<QueryBoundary {...userResult}>
			<div className='eup-module__toolbar'>
				<div>
					<p className='eup-module__toolbar-title'>{users.length} users</p>
					<p className='eup-module__toolbar-meta'>Invite members and manage team assignments</p>
				</div>
				<Button type='primary' icon={<PlusOutlined />} onClick={handleClick}>
					Add user
				</Button>
			</div>

			<Table
				className='eup-admin-table'
				dataSource={users}
				pagination={{ pageSize: 20, showSizeChanger: false, hideOnSinglePage: true }}
				columns={columns}
				rowKey='id'
				scroll={{ x: 980 }}
				locale={{
					emptyText: (
						<div className='eup-module__empty'>
							<Empty description='No users yet' />
						</div>
					),
				}}
			/>
			<Modal
				open={visible}
				title={record ? 'Update User' : 'Add New User'}
				okText={record ? 'Update User' : 'Add User'}
				okButtonProps={{ loading: updateUserGroups.isLoading || addNewUserToGroups.isLoading }}
				onOk={handleOk}
				onCancel={handleCancel}
			>
				<UserForm form={form} teamName={teamName} record={record} onSubmit={handleSubmit} />
			</Modal>
		</QueryBoundary>
	);
};

export default Users;
