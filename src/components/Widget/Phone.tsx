/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Phone number widget
 */

import React from 'react';

interface IPhoneProps {
	value?: string;
	readPretty?: boolean;
}

const Phone: React.FC<IPhoneProps> = (props) => {
	const { value, readPretty } = props;
	if (!value) {
		return null;
	}
	if (readPretty) {
		return <>{value}</>;
	}
	const modifiedValue = value.replace(/\D/g, '');
	const lastDigits = modifiedValue.slice(-10);
	let number;

	if (modifiedValue.length > 10) {
		number = `+${modifiedValue.slice(0, modifiedValue.length - 10)} (${lastDigits.slice(0, 3)}) ${lastDigits?.slice(
			3,
			6,
		)}-${lastDigits.slice(6, 10)}`;
		return (
			<a href={`zoomphonecall://${number}`} onClick={(e) => e.stopPropagation()}>
				{number}
			</a>
		);
	} else if (modifiedValue.length === 10) {
		number = `(${modifiedValue.slice(0, 3)}) ${modifiedValue.slice(3, 6)}-${modifiedValue.slice(6, 10)}`;
		return (
			<a href={`zoomphonecall://${number}`} onClick={(e) => e.stopPropagation()}>
				{number}
			</a>
		);
	}
	return <>{value}</>;
};

export default Phone;
