/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Table widget for recruiter dashabord
 */

import React from 'react';
import { Table as AntDTable, Result } from 'antd';
import _ from 'lodash';

/**
 * Table widget for recruiter dashabord
 */
class Table extends React.PureComponent<ITableProps, ITableStates> {
	/**
	 * Paginations size
	 */
	paginationSize = 10;

	constructor(props: ITableProps) {
		super(props);
		this.state = {
			dataSource: [],
			pagination: props.pagination,
			scrollY: props?.scroll?.y,
		};
		this.paginationSize = _.get(props, 'pageSize', this.paginationSize);
	}

	/**
	 * Default props for the component
	 */
	static defaultProps = {
		loading: false,
		error: false,
		dataSource: [],
		size: 'small',
		bordered: true,
		scroll: { y: 'calc(100vh - 148px)' },
		pagination: false,
		showSorterTooltip: false,
	};

	/**
	 * Pagination height
	 */
	paginationHeight = '30px';

	/**
	 * Default error message
	 */
	defaultErrorMsg = {
		title: 'Oops!',
		subTitle: 'Something went wrong! Please try after sometime.',
	};

	/**
	 * Updates Pagination based on DataSource
	 */
	componentDidMount(): void {
		this.updatePagination();
	}

	/**
	 * Updates Pagination based on DataSource
	 *
	 * @param prevProps
	 */
	componentDidUpdate(prevProps: ITableProps): void {
		this.updatePagination(prevProps);
	}

	/**
	 * Updates Pagination based on DataSource
	 *
	 * @param prevProps
	 */
	updatePagination = (prevProps?: ITableProps): void => {
		const { dataSource, scroll }: any = this.props;
		const { pagination } = this.state;
		const totalRecords = _.size(dataSource);
		if (pagination === false && totalRecords > this.paginationSize) {
			this.setState(({ scrollY }) => ({
				dataSource,
				pagination: {
					position: ['bottomRight'],
					pageSize: this.paginationSize,
					showSizeChanger: true,
					onShowSizeChange: this.handleShowSizeChange,
				},
				scrollY: `calc(${scrollY} - ${this.paginationHeight})`,
			}));
		} else if (pagination && totalRecords <= this.paginationSize) {
			this.setState({ dataSource, pagination: false, scrollY: scroll?.y });
		} else if (prevProps?.dataSource !== dataSource) {
			this.setState({ dataSource });
		}
	};

	/**
	 * sets Pagination size
	 *
	 * @param __
	 * @param size
	 */
	handleShowSizeChange = (__: number, size: number): void => {
		this.setState(({ pagination }) => ({
			pagination: pagination === false ? pagination : { ...pagination, pageSize: size },
		}));
	};

	/**
	 * Renders table
	 */
	render(): JSX.Element {
		const { error } = this.props;
		if ((_.isBoolean(error) && error) || !_.isEmpty(error)) {
			const { title, subTitle } = this.defaultErrorMsg;
			return (
				<Result
					status='warning'
					title={_.get(error, 'title') || title}
					subTitle={_.get(error, 'subTitle') || subTitle}
				/>
			);
		}

		const { scrollY, pagination, dataSource } = this.state;
		const restProps = _.omit(this.props, ['pagination', 'scroll', 'dataSource']);
		// removing x from the scroll causes flash effect in screen table headers
		// TODO - Flash effect on Table antD v4.3
		return <AntDTable dataSource={dataSource} scroll={{ y: scrollY }} pagination={pagination} {...restProps} />;
	}
}

export default Table;
