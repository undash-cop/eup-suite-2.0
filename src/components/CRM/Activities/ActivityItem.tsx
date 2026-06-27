/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Activities list item
 */

import React from 'react';
import _ from 'lodash';
import { Button, List, Modal, Space, Typography } from 'antd';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';

import { DateTime, Reference } from 'components/Widget';
import { getOwnerName } from 'app-ui/utils/common';

interface IProps {
	data: FormSubmissions;
	entity?: string;
	entityId?: number;
	recordName?: string | null;
	areActionsVisible?: boolean;
	onClick: (id: number) => void;
}

const ActivityItem: React.FC<IProps> = ({ areActionsVisible, data, onClick }) => {
	const handleEdit = (e: React.MouseEvent) => {
		e.stopPropagation();
	};

	const handleDelete = (e: React.MouseEvent) => {
		e.stopPropagation();

		Modal.confirm({
			title: 'Delete activity?',
			content: 'All information related to this activity will be permanently removed.',
			okText: 'Delete',
			okButtonProps: { danger: true },
			cancelButtonProps: { type: 'text' },
		});
	};

	const handleClick = () => {
		onClick(data.id);
	};

	const author = getOwnerName({
		name: data?.name,
		email: data?.email,
	} as any);

	return (
		<List.Item className='eup-activity-item' onClick={handleClick}>
			<div className='eup-activity-item__header'>
				<div>
					<Typography.Text strong>{data?.action || 'Activity'}</Typography.Text>
					<Typography.Text type='secondary' className='eup-activity-item__meta'>
						{' '}
						by {author || 'Unknown'} · <DateTime value={data.dateadded} />
					</Typography.Text>
				</div>
				{areActionsVisible && (
					<Space size='small'>
						<Button type='text' title='Edit activity' icon={<EditOutlined />} onClick={handleEdit} />
						<Button
							type='text'
							danger
							title='Delete activity'
							icon={<DeleteOutlined />}
							onClick={handleDelete}
						/>
					</Space>
				)}
			</div>
			<div className='eup-activity-item__references'>
				<Typography.Text type='secondary'>Related to: </Typography.Text>
				{_.size(data.references) > 0 ? (
					<>
						<Reference value={_.compact([_.first(data.references), _.nth(data.references, 1)]) as any} />
						{_.size(data.references) > 2 && (
							<Typography.Text type='secondary'>{` +${_.size(data.references) - 2} more`}</Typography.Text>
						)}
					</>
				) : (
					<Typography.Text type='secondary'>—</Typography.Text>
				)}
			</div>
			{data.message ? <p className='eup-activity-item__message'>{data.message}</p> : null}
		</List.Item>
	);
};

export default ActivityItem;
