import React from 'react';
import { useIsFetching } from 'react-query';
import { Spin } from 'antd';
import { LoadingOutlined } from '@ant-design/icons';

const FetchingIndicator = () => {
	const count = useIsFetching();
	const isFetching = count > 0;
	return <Spin indicator={<LoadingOutlined />} spinning={isFetching} style={{ width: isFetching ? 35 : 0 }} />;
};

export { FetchingIndicator };
