import React from 'react';
import classNames from 'classnames';

export interface PageHeaderProps {
	title?: React.ReactNode;
	subTitle?: React.ReactNode;
	extra?: React.ReactNode;
	className?: string;
	children?: React.ReactNode;
}

const PageHeader: React.FC<PageHeaderProps> = ({ title, subTitle, extra, className, children }) => {
	return (
		<div className={classNames('ant-page-header', className)}>
			<div className='ant-page-header-heading'>
				<div className='ant-page-header-heading-left'>
					{(title || subTitle) && (
						<div className='ant-page-header-heading-title'>
							{title}
							{subTitle ? <div className='ant-page-header-heading-sub-title'>{subTitle}</div> : null}
						</div>
					)}
				</div>
				{extra ? <div className='ant-page-header-heading-extra'>{extra}</div> : null}
			</div>
			{children ? <div className='ant-page-header-content'>{children}</div> : null}
		</div>
	);
};

export default PageHeader;
