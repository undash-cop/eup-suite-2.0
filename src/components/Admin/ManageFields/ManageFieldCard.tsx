import React from 'react';
import _ from 'lodash';
import { Tabs, Modal } from 'antd';
import { useActions, useValues } from 'kea';

import ManageFieldModal from './ManageFieldModal';
import ManageFields from './ManageFields';
import logic from 'logics/manageFieldLogic';
import useUpdateEntityDefinition from 'hooks/useUpdateEntityDefinition';
import { ENTITY } from 'utils/constants';

const entities = _.keys(ENTITY);
const defaultActiveKey = _.first(entities);

const ManageFieldCard: React.FC = () => {
	const { definition, entityName, isEdited, modalType, record } = useValues(logic);
	const { setEntityName, setDefinition, resetForm } = useActions(logic);
	const updateEntityDef = useUpdateEntityDefinition();

	const handleClose = () => {
		resetForm();
	};

	const handleSubmit = (fields: ManageFieldsNS.IFormData) => {
		if (modalType === 'create') {
			const payload = {
				id: _.uniqueId(),
				entityname: entityName,
				field: _.toLower(_.replace(fields.displayname, / /g, '')),
				displayname: fields.displayname,
				default: fields.default,
				values: fields.values,
				isrequired: fields.isRequired,
				datatype: fields.datatype,
				widgettype: fields.datatype,
				description: fields.description,
				listtype: fields.listtype,
				issystem: false,
				enabled: true,
				isNew: true,
			};
			setDefinition(definition ? [...definition, payload] : [payload]);
		} else {
			if (definition) {
				const currentRecord = _.find(definition, ({ id }) => id === record.id);
				if (currentRecord) {
					const newRecord = { ...currentRecord, ...fields };
					const definitions = _.map(definition, (def) => (def.id === record.id ? newRecord : def));
					setDefinition(definitions);
				}
			}
		}
		resetForm();
	};

	const handlePublish = async (name: string) => {
		if (definition) {
			const definitions = _.map(definition, (item) => (item.isNew ? _.omit(item, ['id', 'isNew']) : item));

			await updateEntityDef.mutateAsync(definitions, {
				onSuccess: () => {
					setEntityName(name);
				},
			});
		}
	};

	const handlePublishClick = (name: string) => {
		Modal.confirm({
			title: 'Publish field changes?',
			content: 'This may briefly interrupt the server while definitions are updated.',
			okText: 'Continue',
			onOk: async () => {
				return await handlePublish(name);
			},
		});
	};

	const handleChange = (name: string) => {
		if (!isEdited) {
			Modal.confirm({
				title: 'Unpublished changes',
				content:
					'You have unpublished field changes. Publish them before switching entities, or they will be lost.',
				okText: 'Publish',

				onOk: async () => {
					return await handlePublish(name);
				},
			});
		} else {
			setEntityName(name);
		}
	};

	return (
		<>
			<Tabs
				className='eup-admin-tabs'
				defaultActiveKey={defaultActiveKey}
				activeKey={entityName}
				onChange={handleChange}
				items={[
					{
						key: ENTITY.contact.name,
						label: ENTITY.contact.title,
						children: <ManageFields onPublish={handlePublishClick} />,
					},
					{
						key: ENTITY.account.name,
						label: ENTITY.account.title,
						children: <ManageFields onPublish={handlePublishClick} />,
					},
					{
						key: ENTITY.recruitment.name,
						label: ENTITY.recruitment.title,
						children: <ManageFields onPublish={handlePublishClick} />,
					},
					{
						key: ENTITY.opportunity.name,
						label: ENTITY.opportunity.title,
						children: <ManageFields onPublish={handlePublishClick} />,
					},
				]}
			/>
			<ManageFieldModal visible={modalType} onSubmit={handleSubmit} onClose={handleClose} record={record} />
		</>
	);
};

export default ManageFieldCard;
