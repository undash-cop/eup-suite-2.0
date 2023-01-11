/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Long text Widget
 */

import DOMPurify from 'dompurify';
import React, { PropsWithChildren } from 'react';
import { Modal } from 'antd';

interface IProps {
	displayName: string;
	value: any;
	widget: any;
}

const LongText: React.FC<PropsWithChildren<IProps>> = (props) => {
	const { widget, value, displayName, children } = props;
	const handleClick = () => {
		Modal.info({
			title: `${displayName} change preview`,
			content:
				widget === 'RichText' ? (
					<div
						className='edit-history-modal'
						dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(value) }}
					/>
				) : (
					<div className='edit-history-modal'>{value}</div>
				),
			closable: true,
			okButtonProps: { style: { display: 'none' } },
			width: 800,
			icon: null,
		});
	};

	if (!value) {
		return <>-</>;
	}

	return (
		<div onClick={handleClick} style={{ color: '#5B47A5', cursor: 'pointer' }}>
			{children}
		</div>
	);
};

export default LongText;
