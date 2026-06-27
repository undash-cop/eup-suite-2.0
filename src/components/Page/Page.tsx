/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Page component
 */

import React, { PureComponent } from 'react';
import _ from 'lodash';
import PageHeader from 'app-ui/lib/antd/PageHeader';
import { Result, Spin, Button, Space } from 'antd';
import { LoadingOutlined, ReloadOutlined } from '@ant-design/icons';

import { FetchingIndicator } from '../FetchingIndicator';

/**
 * Page props
 *
 * @interface IPageProps
 */
interface IPageProps {
	/**
	 *
	 * title
	 *
	 * @type {string}
	 * @memberof IPageProps
	 */
	title?: React.ReactNode;
	/**
	 *
	 * subTitle
	 *
	 * @type {string}
	 * @memberof IPageProps
	 * optional
	 */
	subTitle?: React.ReactNode;
	/**
	 *
	 * error
	 *
	 * @type {boolean}
	 * @memberof IPageProps
	 * optional
	 */
	error?: boolean;
	/**
	 *
	 * loading
	 *
	 * @type {boolean}
	 * @memberof IPageProps
	 * optional
	 */
	loading?: boolean;
	/**
	 *
	 * children
	 *
	 * @type {any}
	 * @memberof IPageProps
	 * optional
	 */
	children?: any;
	/**
	 *
	 * extra
	 *
	 * @type {Array<React.ReactNode>}
	 * @memberof IPageProps
	 * optional
	 */
	extra?: React.ReactNode[];
	/**
	 *
	 * className
	 *
	 * @type {string}
	 * @memberof IPageProps
	 * optional
	 */
	className?: string;
	/**
	 * className
	 *
	 * @type {Function}
	 * @memberof IPageProps
	 * optional
	 */
	reload?: () => void;
}

/**
 * content wrapper style
 *
 * @type {object}
 */
const contentWrapperStyle: React.CSSProperties = {
	background: 'transparent',
};

/**
 * class component for Page
 *
 * @class Page
 * @augments PureComponent
 * @exports
 */
export class Page extends PureComponent<IPageProps> {
	/**
	 *
	 * defaultProps
	 *
	 * @static
	 * @memberof Page
	 */
	static defaultProps = {
		title: '',
		subTitle: '',
		error: false,
		loading: false,
		extra: [],
	};

	/**
	 * render error page if error true
	 *
	 * @param root0
	 * @param root0.error
	 * @param root0.reload
	 * @memberof Page
	 */
	// tslint:disable-next-line: variable-name
	static ErrorPage = ({ error, reload }: IPageProps) =>
		error ? (
			<Result
				status={403}
				title='Oops...'
				subTitle='Sorry, we are having trouble showing the data!'
				extra={
					_.isFunction(reload) ? (
						<Button
							key='reload'
							type='primary'
							icon={<ReloadOutlined />}
							onClick={() => {
								if (_.isFunction(reload)) {
									reload();
								}
							}}
						>
							{'Reload'}
						</Button>
					) : undefined
				}
			/>
		) : null;

	/**
	 * render loading component only if loading true
	 *
	 * @param root0
	 * @param root0.loading
	 * @memberof Page
	 */
	// tslint:disable-next-line: variable-name
	static LoadingPage = ({ loading }: IPageProps) => {
		return loading ? (
			<Spin indicator={<LoadingOutlined style={{ fontSize: 24 }} spin />} size={'large'} />
		) : null;
	};

	/**
	 * render children only if no loading or not having error
	 *
	 * @param {IPageProps} param0
	 * @memberof Page
	 */
	// tslint:disable-next-line: variable-name
	static Children = ({ error, loading, children }: IPageProps) => {
		if (loading || error) {
			return null;
		}
		return children;
	};

	/** Page Renderer */
	render() {
		const { children, error, loading, title, subTitle, extra = [] } = this.props;
		return (
			<PageHeader
				title={title}
				subTitle={subTitle}
				extra={[...extra, <FetchingIndicator key='page-loader' />]}
				className={this.props.className}
			>
				<div style={contentWrapperStyle}>
					{React.Children.map(children, (childElement) => {
						return React.cloneElement(childElement as React.ReactElement<any>, {
							error,
							loading,
						});
					})}
				</div>
			</PageHeader>
		);
	}
}

/**
 * compund component for Page
 *
 * @param {IPageProps} param0
 */
const pageWrapper = ({ children, error, loading, title, subTitle, extra, className, reload }: IPageProps) => {
	return (
		<Page
			error={error}
			loading={loading}
			title={title}
			subTitle={subTitle}
			extra={[<Space key='all'>{extra}</Space>]}
			className={className}
			reload={reload}
		>
			<Page.ErrorPage reload={reload} />
			<Page.LoadingPage />
			<Page.Children> {children} </Page.Children>
		</Page>
	);
};

export default pageWrapper;
