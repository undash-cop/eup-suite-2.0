/**
 * @author Karthik <karthik.x@314ecorp.com>
 * @description Range Picker
 */

import React from 'react';
import { DatePicker } from 'antd';
import { LoadingOutlined, CalendarOutlined } from '@ant-design/icons';
import _ from 'lodash';
import { RangePickerProps } from 'antd/lib/date-picker/index';
import moment, { Moment } from 'moment';

export const DATE_RANGE_PICKER_DATE_FORMAT = 'MM/DD/YYYY';

declare interface IRangePickerStates {
	value?: RangeValue<Moment>;
	ranges?: Ranges;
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
		this.setState({
			value: this.getMomentObjects(value),
		});
	}

	componentDidUpdate(prevProps: IRangePickerProps) {
		const val = this.props.value;
		if (val !== prevProps.value) {
			this.setState({
				value: this.getMomentObjects(val),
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

	getMomentObjects = (value: string[]): [Moment, Moment] => {
		return [moment(value[0]), moment(value[1])];
	};
	/**
	 * generates Ranges
	 */
	generateRanges = (): Ranges | undefined => {
		const { disableFuture, disablePast, showToday, ranges: propsRanges } = this.props;
		if (!propsRanges || _.isObject(propsRanges)) {
			return propsRanges;
		}

		const ranges = {};
		const today = moment();

		if (showToday) {
			_.setWith(ranges, 'Today', [today, today], Object);
		}

		if (!disablePast) {
			const currentMonthStarts = disablePast ? today : moment().startOf('month');
			const currentMonthEnd = disableFuture ? today : moment().endOf('month');
			_.setWith(ranges, 'Month to date', [currentMonthStarts, currentMonthEnd], Object);

			const lastMonthStart = moment()
				.subtract(1, 'month')
				.startOf('month');
			const lastMonthEnds = moment()
				.subtract(1, 'month')
				.endOf('month');
			_.setWith(ranges, 'Last Month', [lastMonthStart, lastMonthEnds], Object);

			const quarterStarts = moment().startOf('quarter');
			const quarterEnds = today;
			_.setWith(ranges, 'Quarter to date', [quarterStarts, quarterEnds], Object);

			const lastQuarter = moment().quarter() - 1;
			const lastQuarterStarts = moment()
				.quarter(lastQuarter)
				.startOf('quarter');
			const lastQuarterEnds = moment()
				.quarter(lastQuarter)
				.endOf('quarter');
			_.setWith(ranges, 'Last Quarter', [lastQuarterStarts, lastQuarterEnds], Object);

			const yearStarts = moment().startOf('year');
			_.setWith(ranges, 'Year to date', [yearStarts, today], Object);

			const lastYearStarts = moment()
				.subtract(1, 'year')
				.startOf('year');
			const lastYearEnds = moment()
				.subtract(1, 'year')
				.endOf('year');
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
			this.rangePickerRef.current.blur();
			const { value } = this.props;
			this.setState({ value: this.getMomentObjects(value) });
		}
	};

	/**
	 * handler for dateRange change
	 *
	 * @param {RangeValue<Moment>} value
	 * @param {[string, string]} formatString
	 */
	handleChange = (value: RangeValue<Moment>, formatString: [string, string]): void => {
		this.setState({ value });
		const { onChange } = this.props;
		if (typeof onChange === 'function' && value) {
			const dateRange = _.map(value, (date) => {
				return date ? date.toISOString() : null;
			});
			onChange(dateRange, formatString);
		}
	};

	/**
	 * Disable Dates
	 *
	 * @param current
	 */
	disabledDate = (current: Moment): boolean => {
		const { disableFuture, disablePast } = this.props;

		const minDate = _.get(this.props, 'min');
		if (disablePast) {
			// eslint-disable-next-line @typescript-eslint/ban-ts-comment
			// @ts-ignore
			return current && current < moment().startOf('day');
		}

		if (disableFuture) {
			// eslint-disable-next-line @typescript-eslint/ban-ts-comment
			// @ts-ignore
			return current && current > moment().endOf('day');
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
				ranges={ranges}
				{...restProps}
			/>
		);
	}
}

export default RangePicker;
