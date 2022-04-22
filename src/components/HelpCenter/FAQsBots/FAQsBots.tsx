/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description  renders the Help Center FAQs Bot component
 */

import React from 'react';
import { Space, Empty } from 'antd';

class FAQsBot extends React.Component<any, any> {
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

export default FAQsBot;
