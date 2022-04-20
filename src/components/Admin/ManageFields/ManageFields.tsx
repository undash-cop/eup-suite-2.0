import React, { useMemo } from 'react';
import _ from 'lodash';
import { Table, Button, Space } from 'antd';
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
		setDefinition(_.filter(definition, (item) => item.id === record.id));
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
			<Table
				title={() => (
					<div style={{ display: 'flex', justifyContent: 'flex-end' }}>
						<Space direction='horizontal'>
							<Button onClick={handleField}>Create Field</Button>
							<Button
								type='primary'
								disabled={isEdited}
								onClick={() => {
									onPublish(entityName);
								}}
							>
								Publish
							</Button>
						</Space>
					</div>
				)}
				dataSource={dataSource}
				pagination={false}
				columns={columns}
				rowKey={'id'}
			/>
		</QueryBoundary>
	);
};

export default ManageFields;
