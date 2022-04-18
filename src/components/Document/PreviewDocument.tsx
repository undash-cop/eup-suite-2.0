/**
 * @author Saad <mohammed.saadullah@undash-cop.com>
 * @description Preview of document after upload submit
 */

import React from 'react';
import DocViewer, { DocViewerRenderers } from 'react-doc-viewer';

interface PreviewDocumentProps {
	url: string | null;
}

const PreviewDocument: React.FC<PreviewDocumentProps> = ({ url }) => {
	if (url == null) {
		return <div>Document upload failed</div>;
	}
	const document = [{ uri: url }];

	return (
		<DocViewer
			documents={document}
			pluginRenderers={DocViewerRenderers}
			config={{
				header: {
					disableFileName: true,
					disableHeader: true,
				},
			}}
		/>
	);
};

export default PreviewDocument;
