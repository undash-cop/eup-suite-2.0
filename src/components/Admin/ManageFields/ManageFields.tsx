import React, { useMemo } from 'react';
import _ from 'lodash';
import { Table, Button, Space, Empty } from 'antd';
import { PlusOutlined, CloudUploadOutlined } from '@ant-design/icons';
import { useActions, useValues } from 'kea';

import QueryBoundary from 'components/QueryBoundary/QueryBoundary';
import logic from 'logics/manageFieldLogic';
import { getColumns } from './ManageFieldsColumns';
interface IProps {
	onPublish: (name: string) => void;
}

const ManageFields: React.FC<IProps> = ({ onPublish }) => {
	const { setModalType, resetForm, setDefinition, setRecord } = useActions(logic);
	const { definition, isLoading, entityName, isEdited } = useValues(logic);

	const dataSource = useMemo(() => _.orderBy(definition, ['displayname'], ['asc']), [definition]);

	const handleEdit = (record: ManageFieldsNS.EntityDefinition) => {
		setRecord(record);
		setModalType('edit');
	};

	const handleDelete = (record: ManageFieldsNS.EntityDefinition) => {
		setDefinition(_.filter(definition, (item) => item.id !== record.id));
	};

	const handleEnable = (checked: boolean, record: ManageFieldsNS.EntityDefinition) => {
		if (definition) {
			const currentRecord = _.find(definition, ({ id }) => id === record.id);
			if (currentRecord) {
				const newRecord = { ...currentRecord, enabled: checked };
				const definitions = _.map(definition, (def) => (def.id === record.id ? newRecord : def));
				setDefinition(definitions);
			}
		}
	};

	const handleField = () => {
		resetForm();
		setModalType('create');
	};

	const columns = getColumns({
		onEdit: handleEdit,
		onEnable: handleEnable,
		onDelete: handleDelete,
	});

	return (
		<QueryBoundary isLoading={isLoading}>
			<div className='eup-module__toolbar'>
				<div>
					<p className='eup-module__toolbar-title'>{dataSource.length} custom fields</p>
					<p className='eup-module__toolbar-meta'>Changes are staged until you publish</p>
				</div>
				<Space>
					<Button icon={<PlusOutlined />} onClick={handleField}>
						Create field
					</Button>
					<Button
						type='primary'
						icon={<CloudUploadOutlined />}
						disabled={isEdited}
						onClick={() => {
							onPublish(entityName);
						}}
					>
						Publish
					</Button>
				</Space>
			</div>

			<Table
				className='eup-admin-table'
				dataSource={dataSource}
				pagination={{ pageSize: 20, showSizeChanger: false, hideOnSinglePage: true }}
				columns={columns}
				rowKey='id'
				locale={{
					emptyText: (
						<div className='eup-module__empty'>
							<Empty description='No custom fields for this entity' />
						</div>
					),
				}}
			/>
		</QueryBoundary>
	);
};

export default ManageFields;
