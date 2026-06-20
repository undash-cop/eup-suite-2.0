declare type Dayjs = import('dayjs').Dayjs;
declare type RangeValue<DateType> = import('rc-picker/lib/interface').RangeValue<DateType>;
declare type EventValue<DateType> = import('rc-picker/lib/interface').EventValue<DateType>;

type RangesType = [EventValue<Dayjs>, EventValue<Dayjs>];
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
	value?: string[];
	onChange?: (dates: string[], formatString: [string, string]) => void;
}

declare type IRangePickerProps = IRangePickerExtraProps & Omit<import('antd/es/date-picker').RangePickerProps, 'presets'>;

declare interface ITableExtraProps {
	error?: boolean | ErrorResult;
	pageSize?: number;
}

declare type ITableProps = import('antd/es/table').TableProps<any> & ITableExtraProps;

declare interface ITableStates {
	dataSource: any[] | undefined;
	pagination?: false | import('antd/es/table').TablePaginationConfig;
	scrollY?: string | number;
}
