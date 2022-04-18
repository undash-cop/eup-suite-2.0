import React from 'react';
import Page from 'app-ui/components/Page';
import { Card } from 'antd';
import UploadDocument from 'app-ui/components/Document/UploadDocument';

// export const allowedFileExtensions = '.mp4,.pdf';

const pageTitle = 'Add Document';

const AddDocument: React.FC = () => {
	return (
		<Page title={pageTitle}>
			<Card style={{ alignItems: 'center' }}>
				<UploadDocument />
			</Card>
		</Page>
	);
};

export default AddDocument;
