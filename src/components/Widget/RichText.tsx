/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Rich text widget
 */

import DOMPurify from 'dompurify';
import React from 'react';
import ReactShadowRoot from 'react-shadow-root';

interface IRichTextProps {
	value?: string | null;
}

const RichText: React.FC<IRichTextProps> = ({ value }) => {
	if (!value) {
		return null;
	}

	return (
		<div style={{ position: 'relative' }}>
			<ReactShadowRoot>
				<div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(value) }} />
			</ReactShadowRoot>
		</div>
	);
};

export default RichText;
