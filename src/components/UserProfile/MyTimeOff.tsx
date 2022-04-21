import React from 'react';
import { Timeline, Card } from 'antd';
import { ClockCircleOutlined } from '@ant-design/icons';

const MyTimeOff: React.FC = () => {
	return (
		<Card>
			<Timeline>
				<Timeline.Item color='green' style={{ fontSize: '14px' }}>
					2020-09-01 - On Vacation
				</Timeline.Item>
				<Timeline.Item color='green' style={{ fontSize: '14px' }}>
					2021-02-10 - Out Sick
				</Timeline.Item>
				<Timeline.Item style={{ fontSize: '14px' }} dot={<ClockCircleOutlined style={{ fontSize: '16px' }} />}>
					2021-05-12 - Technical Issue with Internet
				</Timeline.Item>
				<Timeline.Item color='green' style={{ fontSize: '14px' }}>
					2021-07-01 - Network problems Not able to work remotely
				</Timeline.Item>
			</Timeline>
		</Card>
	);
};

export default MyTimeOff;
