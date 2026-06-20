/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Range Picker
 */

import React from 'react';
import { DatePicker } from 'antd';
import type { RangePickerProps } from 'antd/es/date-picker';
import { LoadingOutlined, CalendarOutlined } from '@ant-design/icons';
import _ from 'lodash';
import dayjs, { Dayjs } from 'dayjs';
import quarterOfYear from 'dayjs/plugin/quarterOfYear';

dayjs.extend(quarterOfYear);

export const DATE_RANGE_PICKER_DATE_FORMAT = 'MM/DD/YYYY';

declare interface IRangePickerStates {
	value?: [Dayjs | null, Dayjs | null];
	ranges?: Record<string, [Dayjs, Dayjs] | (() => [Dayjs, Dayjs])>;
}

/**
 * Range Picker
 *
 * @param {RangePickerProps} props
 */
class RangePicker extends React.PureComponent<IRangePickerProps, IRangePickerStates> {
	constructor(props: IRangePickerProps) {
		super(props);
		this.state = {
			value: [null, null],
			ranges: this.generateRanges(),
		};
	}

	/**
	 * Default props for the component
	 */
	static defaultProps = {
		separator: '-',
		format: DATE_RANGE_PICKER_DATE_FORMAT,
		inputReadOnly: true,
		showToday: false,
	};

	componentDidMount() {
		const { value } = this.props;
		if (value?.length === 2) {
			this.setState({
				value: this.getDayjsObjects(value),
			});
		}
	}

	componentDidUpdate(prevProps: IRangePickerProps) {
		const val = this.props.value;
		if (val !== prevProps.value && val?.length === 2) {
			this.setState({
				value: this.getDayjsObjects(val),
			});
		}
	}

	/**
	 * Ref object to Date RangePicker
	 */
	rangePickerRef: React.RefObject<any> = React.createRef();

	/**
	 * Privents set of props direct contact with antd RangePicker
	 */
	omitList = ['loading', 'value', 'suffixIcon', 'onOpenChange', 'onChange', 'ranges'];

	getDayjsObjects = (value: string[]): [Dayjs, Dayjs] => {
		return [dayjs(value[0]), dayjs(value[1])];
	};
	/**
	 * generates Ranges
	 */
	generateRanges = (): Record<string, [Dayjs, Dayjs] | (() => [Dayjs, Dayjs])> | undefined => {
		const { disableFuture, disablePast, showToday, ranges: propsRanges } = this.props;
		if (!propsRanges || _.isObject(propsRanges)) {
			return propsRanges as Record<string, [Dayjs, Dayjs] | (() => [Dayjs, Dayjs])> | undefined;
		}

		const ranges: Record<string, [Dayjs, Dayjs] | (() => [Dayjs, Dayjs])> = {};
		const today = dayjs();

		if (showToday) {
			_.setWith(ranges, 'Today', [today, today], Object);
		}

		if (!disablePast) {
			const currentMonthStarts = disablePast ? today : dayjs().startOf('month');
			const currentMonthEnd = disableFuture ? today : dayjs().endOf('month');
			_.setWith(ranges, 'Month to date', [currentMonthStarts, currentMonthEnd], Object);

			const lastMonthStart = dayjs().subtract(1, 'month').startOf('month');
			const lastMonthEnds = dayjs().subtract(1, 'month').endOf('month');
			_.setWith(ranges, 'Last Month', [lastMonthStart, lastMonthEnds], Object);

			const quarterStarts = dayjs().startOf('quarter' as dayjs.OpUnitType);
			const quarterEnds = today;
			_.setWith(ranges, 'Quarter to date', [quarterStarts, quarterEnds], Object);

			const lastQuarter = dayjs().quarter() - 1;
			const lastQuarterStarts = dayjs().quarter(lastQuarter).startOf('quarter' as dayjs.OpUnitType);
			const lastQuarterEnds = dayjs().quarter(lastQuarter).endOf('quarter' as dayjs.OpUnitType);
			_.setWith(ranges, 'Last Quarter', [lastQuarterStarts, lastQuarterEnds], Object);

			const yearStarts = dayjs().startOf('year');
			_.setWith(ranges, 'Year to date', [yearStarts, today], Object);

			const lastYearStarts = dayjs().subtract(1, 'year').startOf('year');
			const lastYearEnds = dayjs().subtract(1, 'year').endOf('year');
			_.setWith(ranges, 'Last Year', [lastYearStarts, lastYearEnds], Object);
		}

		return ranges;
	};

	/**
	 * handles picker popup change
	 *
	 * @param {boolean} open
	 */
	handleOpenChange = (open: boolean): void => {
		const { onOpenChange } = this.props;
		if (typeof onOpenChange === 'function') {
			onOpenChange(open);
		}

		if (!open) {
			this.rangePickerRef.current?.blur();
			const { value } = this.props;
			if (value?.length === 2) {
				this.setState({ value: this.getDayjsObjects(value) });
			}
		}
	};

	/**
	 * handler for dateRange change
	 *
	 * @param value
	 * @param formatString
	 */
	handleChange = (value: [Dayjs | null, Dayjs | null] | null, formatString: [string, string]): void => {
		this.setState({ value: value ?? [null, null] });
		const { onChange } = this.props;
		if (typeof onChange === 'function' && value) {
			const dateRange = _.map(value, (date) => {
				return date ? date.toISOString() : null;
			});
			onChange(dateRange as string[], formatString);
		}
	};

	/**
	 * Disable Dates
	 *
	 * @param current
	 */
	disabledDate = (current: Dayjs): boolean => {
		const { disableFuture, disablePast } = this.props;

		const minDate = _.get(this.props, 'min');
		if (disablePast) {
			return current && current < dayjs().startOf('day');
		}

		if (disableFuture) {
			return current && current > dayjs().endOf('day');
		}

		return minDate ? current.isBefore(minDate, 'day') : false;
	};

	/**
	 * Renders Range picker
	 */
	render(): JSX.Element {
		const { value, ranges } = this.state;
		const { loading, suffixIcon: propsSuffixIcon } = this.props;
		const restProps = _.omit(this.props, this.omitList) as RangePickerProps;
		const suffixIcon = propsSuffixIcon || loading ? <LoadingOutlined spin /> : <CalendarOutlined />;

		return (
			<DatePicker.RangePicker
				style={{ width: '220px' }}
				ref={this.rangePickerRef}
				value={value}
				suffixIcon={suffixIcon}
				onChange={this.handleChange}
				onOpenChange={this.handleOpenChange}
				disabledDate={this.disabledDate}
				presets={ranges ? Object.entries(ranges).map(([label, rangeValue]) => ({
					label,
					value: typeof rangeValue === 'function' ? rangeValue() : rangeValue,
				})) : undefined}
				{...restProps}
			/>
		);
	}
}

export default RangePicker;
