/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description  renders the Web Hosting Gallery component
 */

import React from 'react';
import { Space, Empty, Row, Col, Card, Switch, Modal, Button } from 'antd';
import _ from 'lodash';
import useWebConfig, { CACHE_KEY_WEB_CONFIG } from 'hooks/useWebConfig';
import QueryBoundary from 'app-ui/components/QueryBoundary/QueryBoundary';
import { DeleteOutlined } from '@ant-design/icons';
import { useQueryClient } from 'react-query';
import useUpdateSettings from 'app-ui/hooks/useUpdateSettings';

const Gallery: React.FC = () => {
	const queryClient = useQueryClient();
	const webResult = useWebConfig();
	const gallery_list = webResult.data?.gallery_list;
	const updateSettings = useUpdateSettings();

	if (_.isEmpty(webResult.data)) {
		return (
			<Space direction='vertical'>
				<Empty description='No Configuration present' />
			</Space>
		);
	}

	const handleDelete = (value: any) => {
		let webData = webResult?.data;
		_.set(
			webData,
			'gallery_list',
			_.filter(gallery_list, (data: any) => data.id !== value.id),
		);

		Modal.confirm({
			title: 'Warning',
			content: `Are you sure you want to remove ${value.alt}`,
			onOk: async () => {
				return await updateSettings.mutateAsync(
					{ payload: webData, path: 'Web' },
					{ onSuccess: () => void queryClient.invalidateQueries(CACHE_KEY_WEB_CONFIG) },
				);
			},
		});
	};

	const handleUpdate = (value: any) => {
		_.set(value, 'is_published', !value?.is_published);
		const webData = webResult?.data;
		_.forEach(gallery_list, (data: any, key) => {
			if (data?.id === value?.id) {
				_.set(gallery_list, [key], value);
			}
		});
		_.set(webData, 'gallery_list', gallery_list);

		Modal.confirm({
			title: 'Warning',
			content: `Are you sure you want to ${value?.is_published ? 'publish' : 'unpublish'} the image ${value.alt}`,
			onOk: async () => {
				return await updateSettings.mutateAsync(
					{ payload: webData, path: 'Web' },
					{ onSuccess: () => void queryClient.invalidateQueries(CACHE_KEY_WEB_CONFIG) },
				);
			},
		});
	};

	return (
		<QueryBoundary {...webResult}>
			<Row key={'7899h'}>
				{_.map(gallery_list, (imag, key) => (
					<Col key={key} span={8} style={{ padding: 10 }}>
						<Card
							style={{ width: '100%', marginTop: 16 }}
							actions={[
								<Switch
									checkedChildren={'published'}
									unCheckedChildren={'unpublish'}
									checked={imag?.is_published}
									onChange={() => handleUpdate(imag)}
									key='publish-button'
								/>,
								<Button
									icon={<DeleteOutlined key='delete' style={{ color: 'red' }} />}
									onClick={() => handleDelete(imag)}
									key='delete-button'
								/>,
							]}
						>
							<img
								src={
									_.startsWith(imag?.src, 'static')
										? `${webResult?.data?.website}/${imag?.src}`
										: imag?.src
								}
								alt={imag.alt}
								style={{ width: '100%' }}
							/>
						</Card>
					</Col>
				))}
			</Row>
		</QueryBoundary>
	);
};

export default Gallery;
