/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Activities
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

const ActivityItem: React.FC<IProps> = (props) => {
	const { areActionsVisible, data, onClick } = props;

	const handleEdit = (e: React.MouseEvent<HTMLSpanElement>) => {
		e.stopPropagation();
	};

	const handleDelete = (e: React.MouseEvent<HTMLSpanElement>) => {
		e.stopPropagation();

		Modal.confirm({
			title: 'Warning',
			content:
				'Are you sure you want to delete the activity? All information related to the activity will be lost.',
			okText: 'Delete',
			cancelButtonProps: {
				type: 'text',
			},
		});
	};

	const handleClick = () => {
		onClick(data.id);
	};

	return (
		<List.Item onClick={handleClick}>
			<div className='flex-space-between margin-left-right-10'>
				<div className='activities-header'>
					<Typography.Text strong>{data?.action}</Typography.Text>
					<Typography.Text>
						{` by ${` by ${getOwnerName({
							name: data?.name,
							email: data?.email,
						} as any)}
						on `} on `}
					</Typography.Text>
					<Typography.Text>
						<DateTime value={data.dateadded} />
					</Typography.Text>
				</div>
				{areActionsVisible && (
					<Space>
						<Button type='text' title='Edit Activity' shape='circle' onClick={handleEdit}>
							<EditOutlined />
						</Button>
						<Button type='text' title='Delete Activity' shape='circle' onClick={handleDelete}>
							<DeleteOutlined />
						</Button>
					</Space>
				)}
			</div>
			<div className='text-ellipsis'>
				<Space className='activities-references'>
					<Typography.Text>Related To: </Typography.Text>
					{_.size(data.references) > 0 ? (
						<>
							<Reference
								value={_.compact([_.first(data.references), _.nth(data.references, 1)]) as any}
							/>
							{_.size(data.references) > 2 && (
								<Typography.Text>{`and +${_.size(data.references) - 2}`}</Typography.Text>
							)}
						</>
					) : (
						'-'
					)}
				</Space>
			</div>
			<div className='log-activities-wrapper'>Message: {_.isString(data.message) ? data.message : ''}</div>
		</List.Item>
	);
};

export default ActivityItem;
