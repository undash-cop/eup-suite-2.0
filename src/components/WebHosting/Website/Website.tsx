/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description  renders the Web Hosting Website component
 */

import React from 'react';
import { Space, Empty } from 'antd';

class Website extends React.Component<any, any> {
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

export default Website;
