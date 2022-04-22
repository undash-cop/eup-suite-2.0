/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description  renders the Cloud Directory component
 */

import React, { useState } from 'react';
import { Card, Empty, Row, Col, Tree, Button, Tooltip } from 'antd';
import _ from 'lodash';
import { DeleteOutlined, DownloadOutlined, FolderAddOutlined, UploadOutlined } from '@ant-design/icons';

const { DirectoryTree } = Tree;

const treeData = [
	{
		title: 'Stocks',
		key: '0-0',
		children: [
			{ title: 'Product 1.pptx', key: '0-0-0', isLeaf: true },
			{ title: 'Product 2.pptx', key: '0-0-1', isLeaf: true },
		],
	},
	{
		title: 'Resumes',
		key: '0-1',
		children: [
			{ title: 'suman.pdf', key: '0-1-0', isLeaf: true },
			{ title: 'karthik.pdf', key: '0-1-1', isLeaf: true },
			{
				title: 'Profiles',
				key: '0-1-2',
				children: [
					{ title: 'suman latest resume - linkedin.pdf', key: '0-1-2-0', isLeaf: true },
					{ title: 'karthik.pdf', key: '0-1-2-1', isLeaf: true },
				],
			},
		],
	},
	{
		title: 'Cetrificates',
		key: '0-2',
		children: [],
	},
];

const CloudDirectory: React.FC = () => {
	const [preview, setPreview] = useState('');

	const onSelect = (__: React.Key[], info: any) => {
		if (info?.node?.isLeaf) {
			setPreview(info?.node?.title === preview ? '' : info?.node?.title);
		}
	};

	if (_.isEmpty(treeData)) {
		return (
			<Card style={{ alignItems: 'center', textAlign: 'center' }}>
				<Empty />
			</Card>
		);
	}

	return (
		<Row gutter={24} style={{ marginTop: '10px' }}>
			<Col span={6}>
				<Card
					extra={
						<div>
							<Tooltip title={'Create Folder'}>
								<Button icon={<FolderAddOutlined />} shape='round' />
							</Tooltip>
							<Tooltip title={'Upload File'}>
								<Button icon={<UploadOutlined />} shape='round' />
							</Tooltip>
						</div>
					}
				>
					<DirectoryTree multiple defaultExpandAll onSelect={onSelect} treeData={treeData} showIcon />
				</Card>
			</Col>
			<Col span={18}>
				<Card
					title={'File Preview'}
					extra={
						preview && (
							<>
								<Tooltip title={'Download File'}>
									<Button icon={<DownloadOutlined />} shape='round' />
								</Tooltip>
								<Tooltip title={'Delete File'}>
									<Button icon={<DeleteOutlined />} shape='round' danger />
								</Tooltip>
							</>
						)
					}
				>
					{preview ? preview : <Empty />}
				</Card>
			</Col>
		</Row>
	);
};

export default CloudDirectory;
