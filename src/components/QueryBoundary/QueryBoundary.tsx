/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description React Query Boundary
 */

import React from 'react';
import { Button, Result, Spin } from 'antd';
import { ReloadOutlined } from '@ant-design/icons';
import { UseQueryResult } from 'react-query';

const QueryBoundary: React.FC<React.PropsWithChildren<Partial<UseQueryResult>>> = (props) => {
	const { children, isError, isFetching, isLoading, refetch } = props;

	if (isLoading) {
		return (
			<div className='eup-query-boundary eup-query-boundary--loading'>
				<Spin size='large' tip='Loading…' />
			</div>
		);
	}

	if (isError) {
		const extra = refetch && (
			<Button type='primary' icon={<ReloadOutlined />} onClick={() => refetch()}>
				Try again
			</Button>
		);
		return (
			<div className='eup-query-boundary eup-query-boundary--error'>
				<Result
					status='error'
					title='Unable to load data'
					subTitle='Something went wrong while fetching this view. Please try again.'
					extra={extra}
				/>
			</div>
		);
	}

	return (
		<Spin spinning={isFetching} tip='Refreshing…'>
			<div>{children}</div>
		</Spin>
	);
};

QueryBoundary.defaultProps = {
	isError: false,
	isFetching: false,
	isLoading: false,
};

export default QueryBoundary;
