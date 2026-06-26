import React from 'react';
import { Button, Card, Col, Row, Typography } from 'antd';
import {
	CalendarOutlined,
	FormOutlined,
	ProjectOutlined,
	SafetyOutlined,
	SettingOutlined,
	TeamOutlined,
} from '@ant-design/icons';
import { Link } from 'react-router-dom';

import productConfig from 'config/productConfig';

const { Title, Paragraph } = Typography;

const iconMap: Record<string, React.ReactNode> = {
	schedule: <CalendarOutlined style={{ fontSize: 28, color: '#1677ff' }} />,
	team: <TeamOutlined style={{ fontSize: 28, color: '#1677ff' }} />,
	project: <ProjectOutlined style={{ fontSize: 28, color: '#1677ff' }} />,
	form: <FormOutlined style={{ fontSize: 28, color: '#1677ff' }} />,
	setting: <SettingOutlined style={{ fontSize: 28, color: '#1677ff' }} />,
	safety: <SafetyOutlined style={{ fontSize: 28, color: '#1677ff' }} />,
};

const ProductHome: React.FC = () => {
	return (
		<div className='product-site'>
			<section className='product-site__hero'>
				<Title level={1} className='product-site__hero-title'>
					{productConfig.productName}
				</Title>
				<Paragraph className='product-site__hero-text'>{productConfig.heroDescription}</Paragraph>
				<div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
					<Link to='/ui'>
						<Button type='primary' size='large' ghost>
							Login to Admin
						</Button>
					</Link>
					<Link to='/features'>
						<Button size='large' ghost>
							View Features
						</Button>
					</Link>
					<Link to='/pricing'>
						<Button size='large' ghost>
							Pricing
						</Button>
					</Link>
				</div>
			</section>

			<section className='product-site__section'>
				<Title level={2} className='product-site__section-title'>
					Everything your team needs to operate
				</Title>
				<Paragraph type='secondary' className='product-site__section-subtitle'>
					{productConfig.tagline}
				</Paragraph>
				<Row gutter={[24, 24]}>
					{productConfig.features.map((feature) => (
						<Col xs={24} sm={12} lg={8} key={feature.key}>
							<Card hoverable style={{ height: '100%' }}>
								<div style={{ marginBottom: 12 }}>{iconMap[feature.icon]}</div>
								<Title level={4}>{feature.title}</Title>
								<Paragraph type='secondary'>{feature.description}</Paragraph>
							</Card>
						</Col>
					))}
				</Row>
			</section>

			<section className='product-site__section' style={{ paddingTop: 0, textAlign: 'center' }}>
				<Card style={{ background: '#f0f5ff', border: 'none' }}>
					<Title level={3}>Ready to get started?</Title>
					<Paragraph type='secondary'>
						Talk to our sales team for pricing, onboarding, and a product walkthrough.
					</Paragraph>
					<Link to='/pricing'>
						<Button type='primary' size='large'>
							Contact Sales Team
						</Button>
					</Link>
				</Card>
			</section>
		</div>
	);
};

export default ProductHome;
