/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description  renders the select component to search for the documents
 */

import React from 'react';
import { Select, Spin, Button, Space, Typography, Tag, Input } from 'antd';
import _ from 'lodash';
import { CheckboxChangeEvent } from 'antd/es/checkbox';
import AuthHelper from 'utils/AuthHelper';

/**
 * component to render the antd select to search for the documents
 */
class SearchDocuments extends React.Component<
	SearchDocumentNS.ISearchDocumentProps,
	SearchDocumentNS.ISearchContentState
> {
	constructor(props: SearchDocumentNS.ISearchDocumentProps) {
		super(props);
		this.state = {
			enteredInputValue: '',
			selectedRoles: [],
		};
	}

	/**
	 * function to return the select options
	 */
	getSelectOptions = () => {
		if (this.props.suggestApiError && !this.props.inputLoader) {
			return (
				<Select.Option key='no-content-found' value='no-content-found'>
					{'No content found'}
				</Select.Option>
			);
		}
		return _.map(this.props.searchResults, (eachSearchResult) => {
			return (
				<Select.Option key={eachSearchResult} value={eachSearchResult}>
					{eachSearchResult}
				</Select.Option>
			);
		});
	};

	/**
	 * function to get executed on search in select component it is a debounced function
	 */
	debouncedFunction = _.debounce((valueToSearch: string) => {
		if (_.size(valueToSearch) >= 3) {
			this.props.setSearchResults(valueToSearch, this.state.selectedRoles);
		}
	}, 500);

	/**
	 * function to execute on search of value
	 *
	 * @param valueToSearch
	 */
	handleOnSearch = (valueToSearch: string) => {
		this.setState(
			{
				enteredInputValue: valueToSearch,
			},
			() => this.debouncedFunction(valueToSearch),
		);
	};

	/**
	 * function to get executed on select of option
	 *
	 * @param valueToSearch
	 */
	handleOnSelect = (valueToSearch: string) => {
		this.setState(
			{
				enteredInputValue: valueToSearch,
			},
			() => {
				this.props.searchDocument(valueToSearch, this.state.selectedRoles);
			},
		);
	};

	/**
	 * function to get executed on click of search button
	 */
	handleOnClickOfSearch = () => {
		this.props.searchDocument(this.state.enteredInputValue, this.state.selectedRoles);
	};

	handleChangeSelectedRoles = (selectedRoles: string[] | any) => {
		this.setState({
			selectedRoles,
		});
	};

	handleSelectAll = (event: CheckboxChangeEvent) => {
		this.setState({
			selectedRoles: event?.target.checked ? this.props.roles : [],
		});
	};

	componentDidMount() {
		const tokenResponse = AuthHelper.getEpicTokenResponse();
		const query = new URL(document.location.href).searchParams.get('query');
		if (tokenResponse.query || query) {
			this.setState(
				{
					enteredInputValue: tokenResponse.query ? tokenResponse.query : query,
				},
				() => {
					this.handleOnClickOfSearch();
				},
			);
		}
		if (this.props.isFetched) {
			this.setInitialRoles();
		}
	}

	componentDidUpdate(prevProps: SearchDocumentNS.ISearchDocumentProps) {
		if (!prevProps.isFetched && this.props.isFetched) {
			this.setInitialRoles();
		}
	}

	setInitialRoles = (): void => {
		if (this.props.applyRoleFilter) {
			// select all roles by default if listunasigned roles is selected
			if (this.props.listUnasignedRoles) {
				this.setState({ selectedRoles: this.props.roles });
			} else {
				this.setState({
					selectedRoles: this.props.assignedRoles,
				});
			}
		}
	};

	handleChange(tag: any, checked: any) {
		const { selectedRoles } = this.state;
		const nextSelectedTags = checked ? [...selectedRoles, tag] : selectedRoles.filter((t) => t !== tag);
		this.setState({ selectedRoles: nextSelectedTags });
	}

	/**
	 * function to render the antd select component to search for the required document
	 */
	render() {
		const { selectedRoles } = this.state;
		const hasNoRolesToSearch =
			this.props.applyRoleFilter && !this.props.listUnasignedRoles && _.isEmpty(selectedRoles);
		return (
			<Space direction='vertical'>
				<div>
					<Input.Group compact>
						<Select
							placeholder='What are you looking for?'
							showSearch
							notFoundContent={this.props.inputLoader ? <Spin size='small' spinning={true} /> : null}
							style={{ fontSize: 14, fontWeight: 400, width: '50vw' }}
							onSearch={this.handleOnSearch}
							disabled={hasNoRolesToSearch}
							showArrow={false}
							value={this.state.enteredInputValue}
							onSelect={this.handleOnSelect}
							mode={'SECRET_COMBOBOX_MODE_DO_NOT_USE' as 'multiple'}
							onKeyDown={(event) => {
								if (event.keyCode === 13 && !hasNoRolesToSearch) {
									this.handleOnSelect(String((event.target as HTMLInputElement).value ?? ''));
								}
							}}
						>
							{this.getSelectOptions()}
						</Select>

						<Button
							type='primary'
							onClick={this.handleOnClickOfSearch}
							disabled={_.size(this.state.enteredInputValue) < 3 || hasNoRolesToSearch}
						>
							Dashboard
						</Button>
					</Input.Group>
				</div>
				<div>
					{this.props.applyRoleFilter ? (
						<Space direction='horizontal' style={{ marginBottom: '8px' }}>
							{hasNoRolesToSearch ? (
								<Typography.Text type='danger'>
									* Category not assigned, please contact your admin
								</Typography.Text>
							) : (
								<>
									<Typography.Text style={{ fontSize: 12, fontWeight: 600 }}>
										Categories:
									</Typography.Text>
									<Space direction='horizontal' style={{ flexWrap: 'wrap' }}>
										{_.map(this.props.roles, (role) => {
											return (
												<Tag.CheckableTag
													key={role}
													className='roles-tag'
													checked={selectedRoles.indexOf(role) > -1}
													onChange={(checked) => this.handleChange(role, checked)}
												>
													{role}
												</Tag.CheckableTag>
											);
										})}
									</Space>
								</>
							)}
						</Space>
					) : null}
				</div>
			</Space>
		);
	}
}

export default SearchDocuments;
