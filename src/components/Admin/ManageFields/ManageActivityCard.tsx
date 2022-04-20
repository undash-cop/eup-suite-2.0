import React, { useState } from 'react';
import _ from 'lodash';
import { DeleteOutlined, EditOutlined, LockOutlined } from '@ant-design/icons';
import { Table, Space, Button, Modal, Card, Typography, Form, Row, Col, Switch } from 'antd';
import { useQueryClient } from 'react-query';

import ActivityForm from './ActivityForm';
import QueryBoundary from 'components/QueryBoundary/QueryBoundary';
import useSettingsByKey, { CHACHE_KEY_SETTING_BY_KEY } from 'hooks/useSettingsByKey';
import useUpdateSettings from 'hooks/useUpdateSettings';

const path = 'activity';

const ManageAcitvityCard: React.FC = () => {
	const queryClient = useQueryClient();
	const [record, setRecord] = useState<ManageFieldsNS.IActivity>();
	const [modalType, setModalType] = useState('');
	const [form] = Form.useForm();
	const activityResult = useSettingsByKey(path);
	const { data } = activityResult;
	const updateSettings = useUpdateSettings();

	const handleEdit = (value: ManageFieldsNS.IActivity) => {
		setRecord(value);
		setModalType('edit');
	};

	const handleOk = () => {
		form.submit();
	};

	const handleDelete = (value: ManageFieldsNS.IActivity) => {
		if (value.locked || !data) {
			return;
		}

		Modal.confirm({
			title: 'Warning',
			content: <p>{`Are you sure you want to remove ${value.name}`}</p>,
			onOk: async () => {
				const payload = { activity: _.filter(data, (item) => item.key !== value.key) };
				await updateSettings.mutateAsync(
					{ payload, path },
					{
						onSuccess: () => {
							void queryClient.invalidateQueries(CHACHE_KEY_SETTING_BY_KEY);
						},
					},
				);
			},
		});
	};

	const handleSubmit = (values: ManageFieldsNS.IActivityFormData) => {
		if (!data) {
			return;
		}
		let payload;
		if (modalType === 'create') {
			payload = {
				activity: _.concat(data, {
					key: _.toLower(_.replace(values.name, / /g, '')),
					name: values.name,
					locked: false,
					countasinteraction: false,
				}),
			};
		} else {
			payload = {
				activity: _.map(data, (item) => (item.key === record?.key ? { ...record, name: values.name } : item)),
			};
		}
		updateSettings.mutate(
			{ payload, path },
			{
				onSuccess: () => {
					void queryClient.invalidateQueries(CHACHE_KEY_SETTING_BY_KEY);
					setRecord(undefined);
					setModalType('');
				},
			},
		);
	};

	const handleChange = (checked: boolean, value: ManageFieldsNS.IActivity) => {
		if (!data) {
			return;
		}
		const payload = {
			activity: _.map(data, (item) =>
				item.key === value.key ? { ...value, countasinteraction: checked } : item,
			),
		};

		updateSettings.mutate(
			{ payload, path },
			{
				onSuccess: () => {
					void queryClient.invalidateQueries(CHACHE_KEY_SETTING_BY_KEY);
					setRecord(undefined);
					setModalType('');
				},
			},
		);
	};

	const column = [
		{
			title: 'Activity Type',
			dataIndex: 'name',
			key: 'name',
			width: '60%',
		},
		{
			title: 'Add as Interactions',
			dataIndex: 'countasinteraction',
			key: 'countasinteraction',
			width: '20%',
			render: (countasinteraction: boolean, value: ManageFieldsNS.IActivity) => (
				<Switch
					checked={countasinteraction}
					disabled={value.locked}
					onChange={(enabled: boolean) => handleChange(enabled, value)}
				/>
			),
		},
		{
			title: 'Edit/Delete',
			dataIndex: 'id',
			key: 'id',
			width: '20%',
			render: (__: string, value: ManageFieldsNS.IActivity) => (
				<Space>
					<Button
						className={'ant-btn-icon'}
						shape={'circle'}
						title='Edit Activity'
						disabled={value.locked}
						onClick={() => handleEdit(value)}
					>
						<EditOutlined />
					</Button>
					<Button
						className={'ant-btn-icon'}
						shape={'circle'}
						title='Delete Activity'
						disabled={value.locked}
						onClick={() => handleDelete(value)}
					>
						{value.locked ? <LockOutlined /> : <DeleteOutlined />}
					</Button>
				</Space>
			),
		},
	];

	const handleCancel = () => {
		setRecord(undefined);
		setModalType('');
	};

	const handleClick = () => {
		setModalType('create');
		form.resetFields();
	};

	return (
		<Card
			title={
				<Row align='middle'>
					<Col span={15}>
						<Typography.Title level={4}>Manage Activity</Typography.Title>
						<Typography.Text>Add activities & set interactions</Typography.Text>
					</Col>
					<Col span={9}>
						<Button onClick={handleClick}>Add Activity +</Button>
					</Col>
				</Row>
			}
			bordered={false}
		>
			<QueryBoundary {...activityResult}>
				<Row>
					<Col xs={24} md={24} lg={14}>
						<Table dataSource={data} pagination={false} columns={column} rowKey={'key'} />
					</Col>
				</Row>
				<Modal
					title={modalType === 'create' ? 'Add Activity' : 'Edit Activity'}
					visible={!!modalType}
					maskClosable={false}
					okText='Add'
					onCancel={handleCancel}
					onOk={handleOk}
				>
					<ActivityForm record={record} form={form} onSubmit={handleSubmit} />
				</Modal>
			</QueryBoundary>
		</Card>
	);
};

export default ManageAcitvityCard;
