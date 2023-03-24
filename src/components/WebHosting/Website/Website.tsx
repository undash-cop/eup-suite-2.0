/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description  renders the Web Hosting Website component
 */

import React from 'react';
import _ from 'lodash';
import { Space, Row, Empty } from 'antd';
import { useValues } from 'kea';

import appLogic from 'logics/appLogic';

const Website: React.FC = () => {
	const { organization } = useValues(appLogic);

	if (_.isEmpty(organization)) {
		return (
			<Space direction='vertical'>
				<Empty />
			</Space>
		);
	}

	return (
		<Row style={{ height: '100vh' }}>
			{organization?.domain ? (
				<iframe src={`//${organization?.domain}`} height={'100%'} width={'100%'} />
			) : (
				<Empty />
			)}
		</Row>
	);
};

export default Website;
