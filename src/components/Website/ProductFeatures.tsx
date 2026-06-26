import React from 'react';
import { Card, Col, Row, Typography } from 'antd';
import { CheckCircleOutlined } from '@ant-design/icons';

import productConfig from 'config/productConfig';

const { Title, Paragraph } = Typography;

const ProductFeatures: React.FC = () => {
	return (
		<div className='product-site'>
			<section className='product-site__section' style={{ paddingTop: 48 }}>
				<Title level={2} className='product-site__section-title'>
					Product Features
				</Title>
				<Paragraph type='secondary' className='product-site__section-subtitle'>
					{productConfig.productName} includes the modules below — shipped and ready for your team.
				</Paragraph>

				<Row gutter={[24, 24]}>
					{productConfig.features.map((feature) => (
						<Col xs={24} md={12} key={feature.key}>
							<Card title={feature.title} style={{ height: '100%' }}>
								<Paragraph>{feature.description}</Paragraph>
								<Paragraph type='secondary'>
									<CheckCircleOutlined style={{ color: '#52c41a', marginRight: 8 }} />
									Included in all plans
								</Paragraph>
							</Card>
						</Col>
					))}
				</Row>
			</section>
		</div>
	);
};

export default ProductFeatures;
