import React from 'react';
import { Button, Card, Col, List, Row, Tag, Typography } from 'antd';
import { CheckOutlined, MailOutlined } from '@ant-design/icons';

import productConfig, { getSalesMailto } from 'config/productConfig';

const { Title, Paragraph } = Typography;

const ProductPricing: React.FC = () => {
	return (
		<div className='product-site'>
			<section className='product-site__section' style={{ paddingTop: 48 }}>
				<Title level={2} className='product-site__section-title'>
					Pricing
				</Title>
				<Paragraph type='secondary' className='product-site__section-subtitle'>
					Flexible plans for teams of every size. Contact our sales team for a quote tailored to your
					organization.
				</Paragraph>

				<Row gutter={[24, 24]} justify='center'>
					{productConfig.pricingTiers.map((tier) => (
						<Col xs={24} md={8} key={tier.key}>
							<Card
								className={`product-site__pricing-card${tier.highlighted ? ' product-site__pricing-card--highlighted' : ''}`}
								title={
									<>
										{tier.name}
										{tier.highlighted && (
											<Tag color='blue' style={{ marginLeft: 8 }}>
												Popular
											</Tag>
										)}
									</>
								}
							>
								<Paragraph type='secondary'>{tier.description}</Paragraph>
								<Title level={3} style={{ marginTop: 16 }}>
									Contact Sales
								</Title>
								<Paragraph type='secondary'>Custom pricing based on team size and rollout scope.</Paragraph>
								<List
									size='small'
									dataSource={tier.features}
									renderItem={(item) => (
										<List.Item style={{ border: 'none', padding: '4px 0' }}>
											<CheckOutlined style={{ color: '#52c41a', marginRight: 8 }} />
											{item}
										</List.Item>
									)}
								/>
								<div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 8 }}>
									<a href={getSalesMailto(tier.name)}>
										<Button type='primary' block icon={<MailOutlined />}>
											Contact Sales Team
										</Button>
									</a>
									<a href={productConfig.demoUrl} target='_blank' rel='noopener noreferrer'>
										<Button block>Book a Demo</Button>
									</a>
								</div>
							</Card>
						</Col>
					))}
				</Row>
			</section>
		</div>
	);
};

export default ProductPricing;
