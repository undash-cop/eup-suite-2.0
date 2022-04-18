/**
 * @author Harish.R <harish.r@undash-cop.com>
 * @description Column selector dropdown
 */

import React, { useState, useEffect, useMemo } from 'react';
import _ from 'lodash';
import { Button, Input, Checkbox } from 'antd';
import { arrayMoveImmutable } from 'array-move';

import mapOrder from 'app-ui/utils/mapOrder';
import { IPersonalization } from './usePersonalization';
import SortableList from './SortableList';

interface IProps {
	visible: boolean;
	columns: Record<string, any>[];
	columnDefinations: Record<string, any>[];
	setVisible: (visible: boolean) => void;
	personalization: IPersonalization;
}

const ColumnSelector: React.FC<IProps> = (props) => {
	const { columns, personalization, columnDefinations, visible, setVisible } = props;

	const [selectedColumns, setSelectedColumns] = useState<string[]>([]);
	const [searchTerm, setSearchTerm] = useState('');

	const [columnsData, setColumnsData] = useState(_.unionBy(columns, columnDefinations, 'key'));
	const [columnsToDisplayKeys, setColumnsToDisplayKeys] = useState(_.map(columns, 'key'));
	const [pinnedItems, setPinnedItems] = useState<any>([]);

	useEffect(() => {
		setColumnsData(_.unionBy(columns, columnDefinations, 'key'));
		const keysToDisplay = _.map(columns, 'key');
		setColumnsToDisplayKeys(keysToDisplay);
		setSelectedColumns(keysToDisplay);
		setPinnedItems(_.chain(columns).filter('fixed').map('key').value());
	}, [columns, columnDefinations, visible]);

	const modifiedColumns = useMemo(
		() => ({
			columnsDataKeys: _.map(columnsData, 'key'),
			titles: _.keyBy(columnsData, 'key'),
		}),
		[columnsData],
	);

	const handleCheckBoxClick = (checked: boolean, key: string) => {
		if (checked) {
			setSelectedColumns(_.uniq(_.concat(selectedColumns, key)));
		} else {
			setSelectedColumns(_.without(selectedColumns, key));
		}
	};

	const handleSave = () => {
		setVisible(false);
		const columnsToSave = _.map(mapOrder(columnsData, selectedColumns, 'key'), 'key');
		const itemsToSave = _.map(columnsToSave, (col) => {
			if (_.includes(pinnedItems, col)) {
				return { key: col, fixed: true };
			} else {
				return { key: col };
			}
		});
		personalization.update(personalization.path, JSON.stringify(itemsToSave));
	};

	const handleReset = () => {
		setVisible(false);
		personalization.update(personalization.path, JSON.stringify([]));
	};

	const handleSortEnd = ({ oldIndex, newIndex }: Record<string, any>) => {
		if (oldIndex !== newIndex) {
			const reOrderedColumns = arrayMoveImmutable(
				mapOrder(
					columnsData,
					_.union(_.concat(selectedColumns, columnsToDisplayKeys), modifiedColumns.columnsDataKeys),
					'key',
				),
				oldIndex,
				newIndex,
			);
			setColumnsData(reOrderedColumns as any);
			const columnsKeys = _.intersection(
				_.map(reOrderedColumns as any, 'key'),
				_.concat(selectedColumns, columnsToDisplayKeys),
			);
			setColumnsToDisplayKeys(columnsKeys);
			const columnsToSelect = _.union(
				_.filter(columnsKeys, (val) => _.includes(selectedColumns, val)),
				selectedColumns,
			);

			setSelectedColumns(columnsToSelect);
		}
	};

	const listItems = useMemo(() => {
		const columnsDataKeys = _.union(columnsToDisplayKeys, modifiedColumns.columnsDataKeys);
		return searchTerm
			? _.chain(columnsData)
					.filter((val: Record<string, any>) => {
						if (_.includes(_.toLower(val.title), _.toLower(searchTerm))) {
							return val;
						}
					})
					.map('key')
					.value()
			: columnsDataKeys;
	}, [searchTerm, columnsToDisplayKeys, modifiedColumns]);

	return (
		<div className='column-selector'>
			<Input
				placeholder={'Search columns'}
				value={searchTerm}
				allowClear
				onChange={(e) => setSearchTerm(e.target.value)}
			/>
			<div className='column-list-wrapper'>
				<div className='column-selector-header'>
					<div>
						<Checkbox
							checked={_.isEqual(_.sortBy(listItems), _.sortBy(selectedColumns))}
							onClick={(e: any) => {
								if (e.target.checked) {
									setSelectedColumns(listItems);
								} else {
									setSelectedColumns([]);
								}
							}}
						>
							View all
						</Checkbox>
					</div>
				</div>

				<SortableList
					listItems={listItems}
					selectedColumns={selectedColumns}
					modifiedColumns={modifiedColumns}
					useDragHandle={true}
					handleCheckBoxClick={handleCheckBoxClick}
					onSortEnd={handleSortEnd}
					pinnedItems={pinnedItems}
					setPinnedItems={setPinnedItems}
				/>
			</div>
			<div className='column-selector-footer'>
				<div>
					<Button
						size='small'
						onClick={() => {
							setVisible(false);
							setSearchTerm('');
							setSelectedColumns(_.map(columns, 'key'));
							setColumnsToDisplayKeys(_.map(columns, 'key'));
							setColumnsData(_.unionBy(columns, columnDefinations, 'key'));
							setPinnedItems(_.map(columns, 'fixed'));
							handleReset();
						}}
					>
						Reset
					</Button>
				</div>
				<div>
					<Button type='primary' size='small' disabled={_.isEmpty(selectedColumns)} onClick={handleSave}>
						Save
					</Button>
				</div>
			</div>
		</div>
	);
};

export default ColumnSelector;
