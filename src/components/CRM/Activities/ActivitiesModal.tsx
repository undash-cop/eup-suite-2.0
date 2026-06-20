/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Recent Activities component
 */

import React from 'react';
import _ from 'lodash';
import { Modal, Space, Typography } from 'antd';

import QueryBoundary from 'components/QueryBoundary/QueryBoundary';
import useActivitiesById from 'hooks/useActivitiesById';
import { DateTime, Reference, RichText } from 'components/Widget';
import { getOwnerName } from 'app-ui/utils/common';

interface IActivitiesModalProps {
	visible: boolean;
	onVisiblityChange: (value: 'close') => void;
	activityId?: number;
}

const ActivitiesModal: React.FC<IActivitiesModalProps> = (props) => {
	const { visible, onVisiblityChange, activityId } = props;

	const activitiesResults = useActivitiesById(activityId);
	const { data, isSuccess } = activitiesResults;

	const handleClose = () => {
		onVisiblityChange('close');
	};

	const title = isSuccess && (
		<div className='activities-modal-header'>
			<Typography.Text strong>{data?.action}</Typography.Text>
			<Typography.Text>{` by ${getOwnerName({
				name: data?.name,
				email: data?.email,
			} as any)} on `}</Typography.Text>
			<Typography.Text>
				<DateTime value={data?.dateadded} />
			</Typography.Text>
		</div>
	);

	return (
		<Modal
			title={title}
			open={visible}
			styles={{ body: { position: 'relative' } }}
			width='60%'
			closable
			footer={null}
			destroyOnHidden
			maskClosable={false}
			onCancel={handleClose}
		>
			<QueryBoundary {...activitiesResults}>
				<Space direction='vertical' size='small' className='full-width'>
					<Typography.Paragraph strong style={{ marginBottom: 0 }}>
						Notes
					</Typography.Paragraph>
					<div className='activity-notes'>
						<RichText value={_.get(data, 'message')} />
					</div>
					<div>
						<Typography.Paragraph strong style={{ marginBottom: 0 }}>
							Related to:
						</Typography.Paragraph>
						{_.isEmpty(_.get(data, 'references')) ? '-' : <Reference value={_.get(data, 'references')} />}
					</div>
				</Space>
			</QueryBoundary>
		</Modal>
	);
};

export default ActivitiesModal;
