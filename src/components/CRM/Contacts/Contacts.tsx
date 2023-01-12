/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description  renders the CRM Contacts component
 */

import React, { useState } from 'react';
import { Button, Space, Table } from 'antd';
import _ from 'lodash';
// import { useQueryClient } from 'react-query';
import { ColumnsType } from 'antd/lib/table';

import { sorter } from 'utils/common';
import useContacts from 'hooks/useContacts';
import { CloseOutlined, EditOutlined } from '@ant-design/icons';
import QueryBoundary from 'app-ui/components/QueryBoundary/QueryBoundary';
import { Link } from 'react-router-dom';
import { generatePath } from 'react-router';
import { ENTITY } from 'app-ui/utils/constants';

const Contacts: React.FC<any> = () => {
	// const queryClient = useQueryClient();
	const [visible, setVisible] = useState(false);
	const [record, setRecord] = useState<Contact>();
	// const [form] = useForm();
	// const addNewUserToGroups = useAddNewUserToGroups();
	// const updateUserGroups = useUpdateUserGroups();
	// const teamResult = useTeams();
	const contactResult = useContacts();
	const { data } = contactResult;
	// const updateUserInfo = useUpdateUserInfo();

	// const handleEnable = (value: Contact) => {
	// 	Modal.confirm({
	// 		title: 'Warning',
	// 		content: `Are you sure you want to remove ${value.firstname}`,
	// 		onOk: async () => {
	// 			return await updateUserInfo.mutateAsync(
	// 				{
	// 					id: value.id,
	// 					payload: { ...value },
	// 				},
	// 				{ onSuccess: () => void queryClient.invalidateQueries(CACHE_KEY_CONTACTS) },
	// 			);
	// 		},
	// 	});
	// };

	// const handleSubmit = (value: AccountSetupNS.IUserFormData) => {
	// 	if (!record) {
	// 		const payload = {
	// 			email: value.email,
	// 			teamNames: teamName ? [teamName] : value.team,
	// 			firstName: value.firstName,
	// 			lastName: value.lastName,
	// 		};
	// 		addNewUserToGroups.mutate(payload, {
	// 			onSuccess: () => {
	// 				void queryClient.invalidateQueries(CACHE_KEY_CONTACTS);
	// 				setVisible(false);
	// 				form.resetFields();
	// 			},
	// 		});
	// 	}

	// 	if (!record?.firstname) return;
	// 	else {
	// 		const info = {
	// 			email: value.email,
	// 			firstName: record.firstname,
	// 			payload: value.team,
	// 		};
	// 		updateUserGroups.mutate(info, {
	// 			onSuccess: () => {
	// 				setVisible(false);
	// 				void queryClient.invalidateQueries(CACHE_KEY_CONTACTS);
	// 				form.resetFields();
	// 			},
	// 		});
	// 	}
	// };

	const handleEdit = (value: Contact) => {
		setRecord(value);
		setVisible(true);
	};

	// const handleCancel = () => {
	// 	setRecord(undefined);
	// 	setVisible(false);
	// form.resetFields();
	// };

	// const handleClick = () => {
	// 	setRecord(undefined);
	// 	setVisible(true);
	// };

	// const handleOk = () => {
	// 	form.submit();
	// };

	const columns: ColumnsType<Contact> = [
		{
			title: 'Full Name',
			dataIndex: 'fullname',
			key: 'fullname',
			width: 200,
			render: (__: string, value: Contact) => {
				return <Link to={generatePath(ENTITY.contact.url, { id: String(value.id) })}>{value?.fullname}</Link>;
			},
			sorter: sorter.text('fullname'),
		},
		{
			title: 'First Name',
			dataIndex: 'firstname',
			key: 'id',
			width: 200,
			render: (__: string, value: Contact) => {
				return value?.firstname;
			},
		},
		{
			title: 'Last Name',
			dataIndex: 'lastname',
			key: 'id',
			width: 200,
			render: (__: string, value: Contact) => {
				return value?.lastname;
			},
		},
		{
			title: 'Company',
			dataIndex: 'company',
			key: 'company',
			width: 200,
			render: (__: string, value: Contact) => _.get(value, 'company.name', ''),
		},
		{
			title: 'Status',
			dataIndex: 'status',
			key: 'status',
			width: 200,
			render: (__: string, value: Contact) => value?.status,
		},
		{
			title: 'Email 1',
			dataIndex: 'email1',
			key: 'email1',
			width: 200,
			render: (email: string) => <a href={`mailto:${email}`}>{email}</a>,
		},
		{
			title: 'Phone 1',
			dataIndex: 'phone1',
			key: 'phone1',
			width: 200,
			render: (phone: string) => <a href={`tel:${phone}`}>{phone}</a>,
		},
		{
			title: 'Email 2',
			dataIndex: 'email2',
			key: 'email2',
			width: 200,
			render: (email: string) => <a href={`mailto:${email}`}>{email}</a>,
		},
		{
			title: 'Phone 2',
			dataIndex: 'phone2',
			key: 'phone2',
			width: 200,
			render: (phone: string) => <a href={`tel:${phone}`}>{phone}</a>,
		},
		{
			title: 'Gender',
			dataIndex: 'gender',
			key: 'gender',
			width: 200,
			render: (__: string, value: Contact) => value?.gender,
		},
		{
			title: 'Owner',
			dataIndex: 'owner',
			key: 'owner',
			width: 200,
			// filters: _.map(data, (item: Contact) => ({ text: item.owner, value: item.owner })),
			onFilter: (value, user) => _.includes(user?.owner, value),
		},
		{
			title: 'Linkedin',
			dataIndex: 'linkedinurl',
			key: 'linkedinurl',
			width: 200,
			render: (__: string, value: Contact) => value?.linkedinurl,
		},
		{
			title: 'Twitter',
			dataIndex: 'twitterhandle',
			key: 'twitterhandle',
			width: 200,
			render: (__: string, value: Contact) => value?.twitterhandle,
		},
		{
			title: 'DOB',
			dataIndex: 'dateofbirth',
			key: 'dateofbirth',
			width: 200,
			render: (val) => (val ? val : ''),
		},
		{
			title: 'Created On',
			dataIndex: 'dateadded',
			key: 'dateadded',
			width: 200,
		},
		{
			title: 'Edit/Remove',
			dataIndex: 'id',
			key: 'id',
			width: 50,

			render: (__: string, value: Contact) => (
				<Space size='middle'>
					<Button className={'ant-btn-icon'} shape={'circle'} onClick={() => handleEdit(value)}>
						<EditOutlined />
					</Button>
					<Button className={'ant-btn-icon'} shape={'circle'} onClick={() => handleEdit(value)}>
						<CloseOutlined style={{ color: 'red' }} />
					</Button>
				</Space>
			),
		},
	];

	console.log(visible, record);

	return (
		// <Space direction='vertical'>
		<QueryBoundary {...contactResult}>
			<Table
				// title={() => (
				// 	<div style={{ display: 'flex', justifyContent: 'flex-end' }}>
				// 		<Button onClick={handleClick}>Add +</Button>
				// 	</div>
				// )}
				dataSource={data}
				pagination={false}
				columns={columns}
				rowKey={'id'}
				scroll={{ x: 'max-content' }}
			/>
			{/* <Modal
				visible={visible}
				title={record ? 'Update User' : 'Add New User'}
				okText={record ? 'Update User' : 'Add User'}
				okButtonProps={{ loading: updateUserGroups.isLoading || addNewUserToGroups.isLoading }}
				// onOk={handleOk}
				onCancel={handleCancel}
			>
				<UserForm form={form} teamName={teamName} record={record} onSubmit={handleSubmit} />
			</Modal> */}
		</QueryBoundary>
		// </Space>
	);
};

export default Contacts;
