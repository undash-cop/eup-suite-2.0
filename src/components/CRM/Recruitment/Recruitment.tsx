/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description  renders the CRM Recruitment component
 */

import React from 'react';
import { Space, Empty } from 'antd';

class Recruitment extends React.Component<any, any> {
	constructor(props: any) {
		super(props);
	}

	render() {
		return (
			<Space direction='vertical'>
				<Empty />
			</Space>
		);
	}
}

export default Recruitment;
