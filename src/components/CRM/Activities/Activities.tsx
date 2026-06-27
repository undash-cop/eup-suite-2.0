/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Activities component
 */

import React, { useState, useMemo } from 'react';
import _ from 'lodash';
import { Button, Space, Select, Tag } from 'antd';
import { PlusOutlined } from '@ant-design/icons';

import ActivitiesModal from './ActivitiesModal';
import ActivityList from './ActivityList';
import QueryBoundary from 'components/QueryBoundary/QueryBoundary';

import useActivitiesByEntity from 'hooks/useActivitiesByEntity';
import { ENTITY } from 'utils/constants';
import { getEntityDisplayName } from 'utils/common';

export interface IRecord {
	id?: number;
	name?: string | null;
}
interface IProps {
	entity: any;
	record: IRecord;
	accountId?: number;
	mode?: 'preview';
	accounts?: any[];
	onAdd?: () => void;
}

export const generateSelectOptions = (
	entityId: number,
	entityname: string,
	label: string,
	settings: any,
): React.ReactElement => (
	<Select.Option key={entityId} value={entityId} label={label}>
		<Space>
			{label}
			<Tag color={`var(--var-${entityname})`} style={{ color: 'black' }}>
				{getEntityDisplayName(settings, entityname)}
			</Tag>
		</Space>
	</Select.Option>
);

const Activities: React.FC<IProps> = (props) => {
	const { entity, record, accountId, accounts, onAdd } = props;
	const previewMode = false;
	const [action, setAction] = useState<'activity' | 'close'>('close');
	const [id, setId] = useState<number>();
	const [current, setCurrent] = useState(1);

	const pagination = {
		hideOnSinglePage: true,
		pageSize: 10,
		showSizeChanger: false,
		current,
		onChange: (page: number) => setCurrent(page),
	};

	const results = useActivitiesByEntity(undefined, undefined, record.id);
	const { data: dataSource } = results;

	const handleClickActivity = (activityId?: number) => {
		setId(activityId);
		setAction('activity');
	};

	const handleAddActivity = () => {
		onAdd?.();
	};

	const disabled = useMemo(
		() =>
			entity === ENTITY.contact.name &&
			(!accounts || !_.find(accounts, (item) => item.account?.id === accountId)?.present),
		[accountId, accounts, entity],
	);

	const header = (
		<div className='eup-module__toolbar eup-activity-toolbar'>
			<div>
				<p className='eup-module__toolbar-title'>Timeline</p>
				<p className='eup-module__toolbar-meta'>Calls, emails, and notes linked to this record</p>
			</div>
			{entity !== ENTITY.account.name && (
				<Button type='primary' icon={<PlusOutlined />} disabled={disabled} onClick={handleAddActivity}>
					Add activity
				</Button>
			)}
		</div>
	);

	return (
		<QueryBoundary {...results}>
			<ActivityList
				previewMode={previewMode}
				dataSource={dataSource}
				pagination={pagination}
				areActionsVisible={false}
				header={header}
				entity={entity}
				record={record}
				onClick={handleClickActivity}
			/>
			<ActivitiesModal visible={action === 'activity'} activityId={id} onVisiblityChange={setAction} />
		</QueryBoundary>
	);
};

export default Activities;
