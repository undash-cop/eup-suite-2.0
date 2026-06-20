/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description React Query Boundary
 */

import React from 'react';
import { Button, Result, Spin } from 'antd';
import { UseQueryResult } from 'react-query';

const QueryBoundary: React.FC<React.PropsWithChildren<Partial<UseQueryResult>>> = (props) => {
	const { children, isError, isFetching, isLoading, refetch } = props;

	if (isLoading) {
		return <Spin tip='Loading...' />;
	}

	if (isError) {
		const extra = refetch && (
			<Button type={'primary'} onClick={() => refetch()}>
				Reload
			</Button>
		);
		return <Result status={'error'} title={'Sorry, we are having trouble showing the data!'} extra={extra} />;
	}

	return (
		<Spin spinning={isFetching} tip='Refreshing...'>
			{children}
		</Spin>
	);
};

QueryBoundary.defaultProps = {
	isError: false,
	isFetching: false,
	isLoading: false,
};

export default QueryBoundary;
