import React from 'react';
import { Button, Space, Typography, Switch } from 'antd';
import { ColumnsType } from 'antd/lib/table';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';

interface IManageFieldsColumnsProps {
	onEdit: (record: ManageFieldsNS.EntityDefinition) => void;
	onEnable: (checked: boolean, record: ManageFieldsNS.EntityDefinition) => void;
	onDelete: (record: ManageFieldsNS.EntityDefinition) => void;
}

export const getColumns = ({
	onEdit,
	onEnable,
	onDelete,
}: IManageFieldsColumnsProps): ColumnsType<ManageFieldsNS.EntityDefinition> => {
	return [
		{
			title: 'Label with Field Type',
			dataIndex: 'displayname',
			key: 'displayname',
			render: (item, record) => (
				<>
					<Typography.Title level={5}> {item}</Typography.Title>
					<Typography.Text>{record.field}</Typography.Text>
				</>
			),
		},
		{
			title: 'Created By',
			dataIndex: 'fieldtype',
			key: 'fieldtype',
			render: (item) => <>{item ? 'System' : 'User'}</>,
		},
		{
			title: 'Required to Add a Record',
			dataIndex: 'isrequired',
			key: 'isrequired',
			render: (item) => <>{item ? 'Yes' : 'No'}</>,
		},
		{
			title: 'Edit',
			dataIndex: 'id',
			key: 'id',
			render: (__: string, record: ManageFieldsNS.EntityDefinition) => {
				return (
					<Space>
						<Button
							className={'ant-btn-icon'}
							shape={'circle'}
							title='Edit Custom Fields'
							onClick={() => onEdit(record)}
						>
							<EditOutlined />
						</Button>
						{record.isNew && (
							<Button
								title='Delete Custom Field'
								className={'ant-btn-icon'}
								shape={'circle'}
								onClick={() => onDelete(record)}
							>
								<DeleteOutlined />
							</Button>
						)}
					</Space>
				);
			},
		},
		{
			title: 'Show/Hide',
			dataIndex: 'id',
			key: 'id',
			render: (__: string, record: ManageFieldsNS.EntityDefinition) => {
				return <Switch checked={record.enabled} onChange={(checked) => onEnable(checked, record)} />;
			},
		},
	];
};
