/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description  renders the Development Projects component
 */

import React from 'react';
import _ from 'lodash';
import { Space, Empty, Card, Col, Row, Avatar } from 'antd';
import { EditOutlined, EllipsisOutlined, SettingOutlined } from '@ant-design/icons';

const { Meta } = Card;

const Projects: React.FC = () => {
	if (!_.isEmpty([])) {
		return (
			<Card style={{ alignItems: 'center', textAlign: 'center' }}>
				<Space direction='vertical'>
					<Empty />
				</Space>
			</Card>
		);
	}

	return (
		<Card title={'Projects list'}>
			<Row gutter={16}>
				<Col span={8}>
					<Card
						bodyStyle={{ minHeight: '30vh' }}
						actions={[
							<SettingOutlined key='setting' />,
							<EditOutlined key='edit' />,
							<EllipsisOutlined key='ellipsis' />,
						]}
					>
						<Meta
							avatar={<Avatar style={{ backgroundColor: '#f56a00' }}>EUP</Avatar>}
							title='EUP Suite 2.0'
							description='Enterprise Unified Process Dashboard for handling the startups face lite managements software'
						/>
					</Card>
				</Col>
				<Col span={8}>
					<Card
						bodyStyle={{ minHeight: '30vh' }}
						actions={[
							<SettingOutlined key='setting' />,
							<EditOutlined key='edit' />,
							<EllipsisOutlined key='ellipsis' />,
						]}
					>
						<Meta
							avatar={<Avatar style={{ backgroundColor: '#1890ff' }}>SIO</Avatar>}
							title='Services.io'
							description='Serviso is platform-independent, thereby customers can independently register and book services along with manage subscriptions, receive real-time service ...'
						/>
					</Card>
				</Col>
				<Col span={8}>
					<Card
						bodyStyle={{ minHeight: '30vh' }}
						actions={[
							<SettingOutlined key='setting' />,
							<EditOutlined key='edit' />,
							<EllipsisOutlined key='ellipsis' />,
						]}
					>
						<Meta
							avatar={<Avatar style={{ backgroundColor: '#87d068' }}>FE</Avatar>}
							title='Future Expenses'
							description='Future Expenses is a comprehensive app that lets users do everything from track spending to review their investment portfolio.'
						/>
					</Card>
				</Col>
			</Row>
		</Card>
	);
};

export default Projects;
