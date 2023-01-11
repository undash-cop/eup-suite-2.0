/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Activity List component
 */

import React from 'react';
import classnames from 'classnames';
import { List } from 'antd';
import { PaginationConfig } from 'antd/lib/pagination';

import ActivityItem from './ActivityItem';
import { IRecord } from './Activities';

interface IProps {
	previewMode: boolean;
	dataSource?: FormSubmissions[];
	pagination: PaginationConfig | false;
	header?: JSX.Element;
	entity: string;
	record: IRecord;
	areActionsVisible: boolean;
	onClick: (id: number) => void;
}

const ActivityList: React.FC<IProps> = (props) => {
	return (
		<List
			className={classnames('recent-activities', { preview: props.previewMode })}
			dataSource={props.dataSource}
			itemLayout='vertical'
			pagination={props.pagination}
			header={props.header}
			renderItem={(componentProps) => (
				<ActivityItem
					data={componentProps}
					areActionsVisible={props.areActionsVisible}
					recordName={props.record.name}
					entity={props.entity}
					entityId={props.record.id}
					onClick={props.onClick}
				/>
			)}
		/>
	);
};

export default ActivityList;
