declare type Moment = import('antd/node_modules/moment/ts3.1-typings/moment').Moment;
declare type RangeValue<DateType> = import('rc-picker/lib/interface').RangeValue<DateType>;
declare type EventValue<DateType> = import('rc-picker/lib/interface').EventValue<DateType>;

type RangesType = [EventValue<Moment>, EventValue<Moment>];
declare type Ranges = Record<string, RangesType | (() => RangesType)>;

/**
 * Range Picker
 */
interface IRangePickerExtraProps {
	loading?: boolean;
	disableFuture?: boolean;
	disablePast?: boolean;
	showToday?: boolean;
	ranges?: true | Ranges;
}

declare type IRangePickerProps = IRangePickerExtraProps & Omit<RangePickerProps, 'ranges'>;

declare interface ITableExtraProps {
	error?: boolean | ErrorResult;
	pageSize?: number;
}

declare type ITableProps = import('antd/lib/table/Table').TableProps<any> & ITableExtraProps;

declare interface ITableStates {
	dataSource: any[] | undefined;
	pagination?: false | import('antd/lib/table/Table').TablePaginationConfig;
	scrollY?: string | number;
}
