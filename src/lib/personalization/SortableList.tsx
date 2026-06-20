/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Sortable list utility function
 */

import React from 'react';
import { SortableContainer, SortableElement, SortableHandle } from 'react-sortable-hoc';
import { PushpinOutlined, PushpinFilled } from '@ant-design/icons';
import { Button, List, Checkbox } from 'antd';
import _ from 'lodash';
import { ArrowMaximizeVertical } from '@styled-icons/fluentui-system-regular/ArrowMaximizeVertical';
import { ANTD_ICON_BTN_CLASS } from 'app-ui/utils/constants';

interface ISortableListProps {
	listItems: string[];
	selectedColumns: string[];
	modifiedColumns: Record<string, any>;
	useDragHandle: boolean;
	handleCheckBoxClick: (checked: boolean, key: string) => void;
	onSortEnd: (sort: Record<string, any>) => void;
	setPinnedItems: (key: string[]) => void;
	pinnedItems: string[];
}

interface ISortableItemProps {
	selectedColumns: string[];
	item: string;
	modifiedColumns: Record<string, any>;
	handleCheckBoxClick: (checked: boolean, key: string) => void;
	setPinnedItems: (key: string[]) => void;
	pinnedItems: string[];
}

const DragHandle = SortableHandle(() => (
	<Button className={ANTD_ICON_BTN_CLASS} shape={'circle'} type='text' style={{ cursor: '-webkit-grab' }}>
		<ArrowMaximizeVertical size={18} />
	</Button>
));

const SortableItemComponent = SortableElement(
	({
		selectedColumns,
		item,
		modifiedColumns,
		handleCheckBoxClick,
		setPinnedItems,
		pinnedItems,
	}: ISortableItemProps) => {
		const selected = _.includes(selectedColumns, item);
		return (
			<List.Item
				className={'sortable-list'}
				actions={[
					<>
						{_.includes(pinnedItems, item) ? (
							<Button
								key={'push-unpin'}
								className={ANTD_ICON_BTN_CLASS}
								shape={'circle'}
								type='text'
								onClick={() => {
									setPinnedItems(_.without(pinnedItems, item));
								}}
							>
								<PushpinFilled className='rotate-icon' />
							</Button>
						) : (
							<Button
								key={'push-pin'}
								className={ANTD_ICON_BTN_CLASS}
								shape={'circle'}
								type='text'
								onClick={() => {
									setPinnedItems(_.uniq([...pinnedItems, item]));
								}}
							>
								<PushpinOutlined />
							</Button>
						)}
					</>,
					<DragHandle key='drag-handle' />,
				]}
			>
				<Checkbox checked={selected} onClick={(e: any) => handleCheckBoxClick(e.target.checked, item)}>
					{_.get(modifiedColumns, ['titles', item, 'title'])}
				</Checkbox>
			</List.Item>
		);
	},
);

const SortableList = (props: ISortableListProps) => {
	const { listItems, selectedColumns, handleCheckBoxClick, modifiedColumns, setPinnedItems, pinnedItems } = props;

	const renderListItem = (item: string, index: number) => {
		const Item = SortableItemComponent as unknown as React.ComponentType<ISortableItemProps & { index: number }>;
		return (
			<Item
				key={index}
				index={index}
				selectedColumns={selectedColumns}
				item={item}
				handleCheckBoxClick={handleCheckBoxClick}
				modifiedColumns={modifiedColumns}
				setPinnedItems={setPinnedItems}
				pinnedItems={pinnedItems}
			/>
		);
	};

	return <List dataSource={listItems} renderItem={renderListItem} />;
};

const SortableListContainer = SortableContainer(SortableList) as React.ComponentType<ISortableListProps>;

export default SortableListContainer;
