/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Web Hosting Gallery Component
 */

import React from 'react';
import PageHeader from 'app-ui/lib/antd/PageHeader';
import { Card, Button } from 'antd';

import GalleryComponent from 'app-ui/components/WebHosting/Gallery/Gallery';
/**
 * Web Hosting Gallery component
 */
const WebHostingGallery = () => {
	return (
		<PageHeader
			title='Gallery'
			subTitle='Manage all the gallery images that needs to be on website'
			extra={[<Button key='upload-image'>Upload Image</Button>]}
		>
			<Card style={{ alignItems: 'center', textAlign: 'center' }}>
				<GalleryComponent />
			</Card>
		</PageHeader>
	);
};

export default WebHostingGallery;
