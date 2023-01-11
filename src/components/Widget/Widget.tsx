/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Component to choose which datatype widget to use
 */

import React from 'react';

import {
	Address,
	Switch,
	Currency,
	Date,
	DateTime,
	Default,
	Email,
	Entity,
	Link,
	Number,
	Phone,
	Percent,
	Rate,
	RichText,
	Reference,
	Tags,
	Input,
	Owner,
	Paragraph,
} from '.';

interface IWidgetProps {
	value: any;
	widget: string;
	definition?: IEntityDefinition;
	entityname?: string;
	entityid?: number;
	readPretty?: boolean;
	type?: 'table' | 'detailedView';
}

const Widget: React.FC<IWidgetProps> = (props) => {
	const { value, widget, entityname, entityid, readPretty, type } = props;

	switch (widget) {
		case 'Switch':
			return <Switch value={value} />;
		case 'Currency':
			return <Currency value={value} />;
		case 'Date':
			return <Date value={value} />;
		case 'DateTime':
			return <DateTime value={value} />;
		case 'Email':
			return (
				<Email value={value} entityname={entityname} entityid={entityid} readPretty={readPretty} type={type} />
			);
		case 'Entity':
			return <Entity value={value} type={type} />;
		case 'Number':
			return <Number value={value} />;
		case 'Phone':
			return <Phone value={value} readPretty={readPretty} />;
		case 'Percent':
			return <Percent value={value} />;
		case 'Paragraph':
			return <Paragraph value={value} type={type} />;
		case 'RichText':
			return <RichText value={value} />;
		case 'Reference':
			return <Reference value={value} />;
		case 'Rate':
			return <Rate value={value} />;
		case 'Tags':
			return <Tags values={value} />;
		case 'Input':
			return <Input value={value} type={type} />;
		case 'Address':
			return <Address value={value} type={type} />;
		case 'Link':
			return <Link value={value} readPretty={readPretty} type={type} />;
		case 'Owner':
			return <Owner value={value} type={type} />;
		default:
			return <Default value={value} />;
	}
};

export default Widget;
