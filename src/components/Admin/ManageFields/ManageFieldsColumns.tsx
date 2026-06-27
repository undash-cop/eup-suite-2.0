import React from 'react';
import { Button, Space, Switch } from 'antd';
import { ColumnsType } from 'antd/es/table';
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
			title: 'Field',
			dataIndex: 'displayname',
			key: 'displayname',
			render: (item, record) => (
				<div className='eup-manage-fields__label'>
					<strong>{item}</strong>
					<span>{record.field}</span>
				</div>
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
					<Space size='small'>
						<Button type='text' icon={<EditOutlined />} title='Edit field' onClick={() => onEdit(record)} />
						{record.isNew && (
							<Button
								type='text'
								danger
								icon={<DeleteOutlined />}
								title='Delete field'
								onClick={() => onDelete(record)}
							/>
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
