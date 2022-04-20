import React from 'react';
import _ from 'lodash';
import { Card, Modal, Tabs, Typography } from 'antd';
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
			title: 'Warning',
			content: 'This activity may cause few seconds of server down you want to contitue',
			okText: 'Continue',
			onOk: async () => {
				return await handlePublish(name);
			},
		});
	};

	const handleChange = (name: string) => {
		if (!isEdited) {
			Modal.confirm({
				title: 'Warning',
				content:
					'You have some unpublished changes, please publish it before you lose it.This activity may cause few seconds of server down you want to contitue',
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
			<Card
				title={
					<>
						<Typography.Title level={4}>Manage Fields</Typography.Title>
						<Typography.Text>Create, edit & delete custom variables</Typography.Text>
					</>
				}
				bordered={false}
			>
				<Tabs defaultActiveKey={defaultActiveKey} onChange={handleChange} activeKey={entityName}>
					<Tabs.TabPane tab={ENTITY.contact.title} key={ENTITY.contact.name}>
						<ManageFields onPublish={handlePublishClick} />
					</Tabs.TabPane>
					<Tabs.TabPane tab={ENTITY.account.title} key={ENTITY.account.name}>
						<ManageFields onPublish={handlePublishClick} />
					</Tabs.TabPane>
					<Tabs.TabPane tab={ENTITY.recruitment.title} key={ENTITY.recruitment.name}>
						<ManageFields onPublish={handlePublishClick} />
					</Tabs.TabPane>
					<Tabs.TabPane tab={ENTITY.opportunity.title} key={ENTITY.opportunity.name}>
						<ManageFields onPublish={handlePublishClick} />
					</Tabs.TabPane>
				</Tabs>
			</Card>
			<ManageFieldModal visible={modalType} onSubmit={handleSubmit} onClose={handleClose} record={record} />
		</>
	);
};

export default ManageFieldCard;
