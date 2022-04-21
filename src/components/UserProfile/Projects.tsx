import React from 'react';
import { Collapse } from 'antd';
import { SettingOutlined } from '@ant-design/icons';

const { Panel } = Collapse;

const callback = (key: unknown) => {
	console.log(key);
};

const text = `
  A dog is a type of domesticated animal.
  Known for its loyalty and faithfulness,
  it can be found as a welcome guest in many households across the world.
`;

const genExtra = () => (
	<SettingOutlined
		onClick={(event) => {
			// If you don't want click extra trigger collapse, you can prevent this:
			event.stopPropagation();
		}}
	/>
);

class Projects extends React.Component {
	render() {
		return (
			<>
				<Collapse defaultActiveKey={['1']} onChange={callback}>
					<Panel header='This is panel header 1' key='1' extra={genExtra()}>
						<div>{text}</div>
					</Panel>
					<Panel header='This is panel header 2' key='2' extra={genExtra()}>
						<div>{text}</div>
					</Panel>
					<Panel header='This is panel header 3' key='3' extra={genExtra()}>
						<div>{text}</div>
					</Panel>
				</Collapse>
			</>
		);
	}
}

export default Projects;
