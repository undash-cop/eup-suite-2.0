/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description EditHistory Table
 */

import React, { useMemo } from 'react';
import _ from 'lodash';
import { ColumnsType } from 'antd/es/table';
import { Table, Typography } from 'antd';
import { useValues } from 'kea';

import Array from 'components/Widget/Array';
import LongText from './LongText';
import QueryBoundary from 'components/QueryBoundary/QueryBoundary';
import Widget from 'components/Widget/Widget';
import logic from 'logics/appLogic';
import useAuditHistory from 'hooks/useAuditHistory';
import { Date } from 'components/Widget';
import { isOnMultiMode } from 'utils/definition';
import { sorter } from 'utils/common';

interface IProps {
	entityId?: number;
	entityName: string;
	mode?: 'preview';
}

const pagination = {
	hideOnSinglePage: true,
	pageSize: 20,
	showSizeChanger: false,
};

const EditHistory: React.FC<IProps> = (props) => {
	const { entityName, entityId, mode } = props;
	const { definitions } = useValues(logic);

	const auditHistoryResults = useAuditHistory(entityName, entityId);
	const { data } = auditHistoryResults;

	const keyedDefinitions = useMemo(() => _.keyBy(_.get(definitions, entityName), 'field'), [definitions, entityName]);

	const filteredData = useMemo(() => {
		const definitionFields = _.keys(keyedDefinitions);
		return _.filter(data, ({ field }) => _.includes(definitionFields, field));
	}, [keyedDefinitions, data]);

	const handleKey = (record: any) => {
		return _.join([record?.field, record?.id], '');
	};

	const renderValue = (key: string) => (value: any, record: any) => {
		const def = _.get(keyedDefinitions, record.field);
		const { widgettype, displayname, entityname } = def;

		if (widgettype === 'RichText' || widgettype === 'Paragraph') {
			return (
				<LongText value={value} widget={widgettype} displayName={displayname}>
					{key === 'old' ? `Old ${displayname}` : `New ${displayname}`}
				</LongText>
			);
		}
		if (isOnMultiMode(def)) {
			return (
				<Array
					value={value}
					widget={widgettype}
					entityname={entityname}
					entityid={entityId}
					definition={def}
					type='table'
				/>
			);
		}

		return (
			<Widget
				definition={def}
				entityid={entityId}
				entityname={entityname}
				readPretty={true}
				value={value}
				widget={widgettype}
				type='table'
			/>
		);
	};

	const column: ColumnsType<any> = [
		{
			title: 'Field Name',
			dataIndex: 'field',
			key: 'field',
			width: 150,
			fixed: 'left',
			sorter: sorter.text('field'),
			onFilter: (value: any, record: any) => value === record.field,
			render: (__, record) => {
				const def = _.get(keyedDefinitions, record.field);
				return <Typography.Text>{def.displayname}</Typography.Text>;
			},
		},
		{
			title: 'Changed From',
			dataIndex: 'old',
			key: 'old',
			width: 150,
			render: renderValue('old'),
		},
		{
			title: 'Changed To',
			dataIndex: 'new',
			key: 'new',
			width: 150,
			render: renderValue('new'),
		},
		{
			title: 'Modified By',
			dataIndex: 'user',
			key: 'user',
			width: 150,
			sorter: sorter.text('user.name'),
			onFilter: (value: any, record: any) => value === record.user.email,
			render: (val: User) => val?.name ?? val?.email,
		},
		{
			title: 'Modified On',
			dataIndex: 'changedate',
			key: 'changedate',
			width: 150,
			sorter: sorter.date('changedate'),
			render: (modifiedon: string) => <Date value={modifiedon} />,
		},
	];

	const previewMode = mode === 'preview';
	let scrollY;
	if (previewMode) {
		scrollY = 'calc(100vh - 164px)';
	} else {
		scrollY = 'calc(100vh - 225px)';
	}

	return (
		<QueryBoundary {...auditHistoryResults}>
			<Table
				className='eup-admin-table edit-history-table'
				rowKey={handleKey}
				dataSource={filteredData}
				columns={column}
				pagination={pagination}
				scroll={{ y: scrollY }}
			/>
		</QueryBoundary>
	);
};

export default EditHistory;
