import { Card, Col, Row } from 'antd';
import EditDocumentForm from 'app-ui/components/Document/EditDocumentForm';
import PreviewDocument from 'app-ui/components/Document/PreviewDocument';
import Page from 'app-ui/components/Page';
import React from 'react';

const pageTitle = 'Edit Document';

const EditDocument: React.FC = () => {
	const search = new URLSearchParams(document.location.search);
	const documentId = search.get('document_id');
	const documentType = search.get('document_type');
	const uploadParam = search.get('uploaded') == '1' ? true : false;
	const url = search.get('url');

	return (
		<Page title={pageTitle}>
			<Row gutter={16}>
				<Col span={12}>
					<PreviewDocument url={url} />
				</Col>
				<Col span={12}>
					<Card style={{ alignItems: 'center' }}>
						<EditDocumentForm
							documentId={documentId}
							documentType={documentType}
							isNewUpload={uploadParam}
						/>
					</Card>
				</Col>
			</Row>
		</Page>
	);
};

export default EditDocument;
