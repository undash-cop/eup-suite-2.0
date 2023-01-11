/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Widget to handle boolean values
 */

import React from 'react';

interface IProps {
	value: boolean | null;
}

const Switch: React.FC<IProps> = ({ value }) => {
	return <>{value ? 'Yes' : 'No'}</>;
};

export default Switch;
