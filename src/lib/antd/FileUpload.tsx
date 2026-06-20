import React, { useState } from 'react';
import _ from 'lodash';
import { Space, Typography } from 'antd';

interface PriceInputProps {
	id: string;
	buttonText?: string;
	previousFile?: string;
	onChange: (value: any) => void;
	accept: string;
	showType?: boolean;
}

const FileUpload: React.FC<PriceInputProps> = ({
	id,
	previousFile,
	onChange,
	accept,
	showType = true,
	buttonText = 'Choose file',
}) => {
	const [fileName, setFilename] = useState('');
	return (
		<Space direction='vertical' className='custom-upload-field' size='small' style={{ minWidth: '305px' }}>
			<input
				type='file'
				id={id}
				className='inputfile'
				accept={accept}
				onChange={(e) => {
					const file = _.get(e.target, ['files', 0]) as File | undefined;
					if (file) {
						setFilename(file.name);
						onChange(file);
					}
				}}
			/>
			<Space>
				<label htmlFor={id} className='label-button'>
					{buttonText}
				</label>
				{fileName || previousFile ? (
					<div>
						<Typography.Link>{previousFile || fileName}</Typography.Link>
					</div>
				) : (
					'No file selected'
				)}
			</Space>
			{showType && accept && (
				<div>
					<Typography.Text type='secondary'>
						Only {_.join(_.split(accept, ','), ' , ')} formats are accepted
					</Typography.Text>
				</div>
			)}
		</Space>
	);
};

export default FileUpload;
