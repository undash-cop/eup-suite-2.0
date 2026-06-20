/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Widget to display number in currency
 */

import React, { useState } from 'react';
import _ from 'lodash';
import { Tooltip } from 'antd';

import AppEvents, { Events } from 'utils/EventBus';

interface ICurrencyProps {
	value?: number | string;
}

const locales = 'en-US';
const currency = 'USD';
const options = {
	style: 'currency' as const,
	minimumFractionDigits: 0,
	maximumFractionDigits: 4,
	currency,
};

const Currency: React.FC<ICurrencyProps> = ({ value }) => {
	const [isCopied, setIsCopied] = useState(false);

	if (!value && value !== 0) {
		return <>{'-'}</>;
	}

	const handleClick = () => {
		void navigator.clipboard
			.writeText(value.toString())
			.then(() => {
				setIsCopied(true);
				setTimeout(() => setIsCopied(false), 5000);
			})
			.catch(() => {
				AppEvents.publish(Events.Error, 'Error in copying the value');
			});
	};

	return (
		<Tooltip title={isCopied ? 'Copied' : 'Click to copy'}>
			<span className='currency' onClick={handleClick}>
				{Intl.NumberFormat(locales, options).format(_.toNumber(value))}
			</span>
		</Tooltip>
	);
};

export default Currency;
