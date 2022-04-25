import React, { useState } from 'react';
import _ from 'lodash';
import { CloseOutlined, EditOutlined } from '@ant-design/icons';
import { Table, Button, Tag, Modal, Space } from 'antd';
import { useForm } from 'antd/lib/form/Form';
import { useQueryClient } from 'react-query';

import QueryBoundary from 'app-ui/components/QueryBoundary/QueryBoundary';
import UserForm from './UserForm';
import useKeycloakUsers, { CACHE_KEY_ALL_USERS } from 'hooks/useUsers';
// import useTeams from 'hooks/useTeams';
import useAddNewUserToGroups from 'hooks/useAddNewUserToGroups';
import useUpdateUserGroups from 'hooks/useUpdateUserGroups';
import useUpdateUserInfo from 'hooks/useUpdateUserInfo';
import { sorter } from 'utils/common';
import { ColumnsType } from 'antd/lib/table';

interface IProp {
	teamName?: string;
}

const Users: React.FC<IProp> = ({ teamName }) => {
	const queryClient = useQueryClient();
	const [visible, setVisible] = useState(false);
	const [record, setRecord] = useState<Users>();
	const [form] = useForm();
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
				value.keycloakhandle ? <Tag color='green'>Joined</Tag> : <Tag color='yellow'>Pending</Tag>,
		},
		{
			title: 'Edit/Remove',
			dataIndex: 'id',
			key: 'id',
			width: 50,

			render: (__: string, value: Users) => (
				<Space size='middle'>
					<Button className={'ant-btn-icon'} shape={'circle'} onClick={() => handleEdit(value)}>
						<EditOutlined />
					</Button>
					<Button className={'ant-btn-icon'} shape={'circle'} onClick={() => handleEnable(value)}>
						<CloseOutlined style={{ color: 'red' }} />
					</Button>
				</Space>
			),
		},
	];
	return (
		<QueryBoundary {...userResult}>
			<Table
				title={() => (
					<div style={{ display: 'flex', justifyContent: 'flex-end' }}>
						<Button onClick={handleClick}>Add +</Button>
					</div>
				)}
				dataSource={data}
				pagination={false}
				columns={columns}
				rowKey={'id'}
				scroll={{ x: 'max-content' }}
			/>
			<Modal
				visible={visible}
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
