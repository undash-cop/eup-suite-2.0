import _ from 'lodash';

const classes = `
/* primary colour */

a {
	color: <%= primary %> !important;
}
::selection {
	background: <%= primary %> !important;
}
html {
	--antd-wave-shadow-color: <%= primary %> !important;
}

[ant-click-animating-without-extra-node='true']::after,
.ant-click-animating-node {
	box-shadow: 0 0 0 0 <%= primary %> !important;
}
@keyframes waveEffect {
	100% {
		box-shadow: 0 0 0 <%= primary %> !important;
	}
}
.ant-alert-info .ant-alert-icon {
	color: <%= primary %> !important;
}
.ant-anchor-ink-ball {
	border: 2px solid <%= primary %> !important;
}
.ant-anchor-link-active > .ant-anchor-link-title {
	color: <%= primary %> !important;
}

.ant-ribbon {
	background-color: <%= primary %> !important;
}
.ant-btn-primary {
	background: <%= primary %> !important;
	border-color: <%= primary %> !important;
}
.ant-btn-primary[disabled],
.ant-btn-primary[disabled]:hover,
.ant-btn-primary[disabled]:focus,
.ant-btn-primary[disabled]:active {
	color: rgba(0, 0, 0, 0.25) !important;
	background: #f5f5f5 !important;
	border-color: #d9d9d9 !important;
	text-shadow: none !important;
	box-shadow: none !important;
}

.ant-btn-link {
	color: <%= primary %> !important;
}
.ant-btn-background-ghost.ant-btn-primary {
	color: <%= primary %> !important;
	border-color: <%= primary %> !important;
}
.ant-picker-calendar-full
	.ant-picker-panel
	.ant-picker-cell-selected
	.ant-picker-calendar-date
	.ant-picker-calendar-date-value,
.ant-picker-calendar-full
	.ant-picker-panel
	.ant-picker-cell-selected:hover
	.ant-picker-calendar-date
	.ant-picker-calendar-date-value,
.ant-picker-calendar-full
	.ant-picker-panel
	.ant-picker-cell-selected
	.ant-picker-calendar-date-today
	.ant-picker-calendar-date-value,
.ant-picker-calendar-full
	.ant-picker-panel
	.ant-picker-cell-selected:hover
	.ant-picker-calendar-date-today
	.ant-picker-calendar-date-value {
	color: <%= primary %> !important;
}
.ant-picker-calendar-full .ant-picker-panel .ant-picker-calendar-date-today {
	border-color: <%= primary %> !important;
}
.ant-card-actions > li > span:hover {
	color: <%= primary %> !important;
}
.ant-card-actions > li > span > .anticon:hover {
	color: <%= primary %> !important;
}
.ant-checkbox-input:focus + .ant-checkbox-inner {
	border-color: <%= primary %> !important;
}
.ant-checkbox-checked::after {
	border: 1px solid <%= primary %> !important;
}
.ant-checkbox-checked .ant-checkbox-inner {
	background-color: <%= primary %> !important;
	border-color: <%= primary %> !important;
}
.ant-checkbox-indeterminate .ant-checkbox-inner::after {
	background-color: <%= primary %> !important;
}
.ant-picker-range .ant-picker-active-bar {
	background: <%= primary %> !important;
}
.ant-picker-ranges .ant-picker-preset > .ant-tag-blue {
	color: <%= primary %> !important;
	background: <%= lite1 %> !important;
	border-color: <%= lite3 %> !important;
}
.ant-picker-panel-focused {
	border-color: <%= primary %> !important;
}
.ant-picker-header-view button:hover {
	color: <%= primary %> !important;
}
.ant-picker-cell-in-view.ant-picker-cell-today .ant-picker-cell-inner::before {
	border: 1px solid <%= primary %> !important;
}
.ant-picker-cell-in-view.ant-picker-cell-selected .ant-picker-cell-inner,
.ant-picker-cell-in-view.ant-picker-cell-range-start .ant-picker-cell-inner,
.ant-picker-cell-in-view.ant-picker-cell-range-end .ant-picker-cell-inner {
	background: <%= primary %> !important;
}
.ant-picker-today-btn {
	color: <%= primary %> !important;
}
.ant-picker-week-panel-row-selected:hover td {
	background: <%= primary %> !important;
}
.ant-dropdown-menu-item-selected,
.ant-dropdown-menu-submenu-title-selected,
.ant-dropdown-menu-item-selected > a,
.ant-dropdown-menu-submenu-title-selected > a {
	color: <%= primary %> !important;
	background-color: <%= lite1 %> !important;
}
.ant-dropdown-menu-submenu-selected .ant-dropdown-menu-submenu-title {
	color: <%= primary %> !important;
}
.ant-dropdown-menu-dark .ant-dropdown-menu-item-selected,
.ant-dropdown-menu-dark .ant-dropdown-menu-item-selected:hover,
.ant-dropdown-menu-dark .ant-dropdown-menu-item-selected > a {
	background: <%= primary %> !important;
}
.ant-form-item-is-validating.ant-form-item-has-feedback .ant-form-item-children-icon {
	color: <%= primary %> !important;
}
.ant-input-group-addon .ant-select-focused .ant-select-selector {
	color: <%= primary %> !important;
}
.ant-list-item-meta-title > a:hover {
	color: <%= primary %> !important;
}
.ant-menu-submenu-selected {
	color: <%= primary %> !important;
}
.ant-menu-item a {
    color: rgba(0, 0, 0, 0.65) !important;
}
.ant-menu-item a:hover {
	color: <%= primary %> !important;
}
.ant-menu-item > .ant-badge a:hover {
	color: <%= primary %> !important;
}
.ant-menu-item:hover,
.ant-menu-item-active,
.ant-menu:not(.ant-menu-inline) .ant-menu-submenu-open,
.ant-menu-submenu-active,
.ant-menu-submenu-title:hover {
	color: <%= primary %> !important;
}
.ant-menu-item-selected {
	color: <%= primary %> !important;
}
.ant-menu-item-selected a,
.ant-menu-item-selected a:hover {
	color: <%= primary %> !important;
}
.ant-menu-submenu:hover > .ant-menu-submenu-title > .ant-menu-submenu-expand-icon,
.ant-menu-submenu:hover > .ant-menu-submenu-title > .ant-menu-submenu-arrow {
	color: <%= primary %> !important;
}
.ant-menu-vertical .ant-menu-submenu-selected,
.ant-menu-vertical-left .ant-menu-submenu-selected,
.ant-menu-vertical-right .ant-menu-submenu-selected {
	color: <%= primary %> !important;
}
.ant-menu-horizontal:not(.ant-menu-dark) > .ant-menu-item:hover,
.ant-menu-horizontal:not(.ant-menu-dark) > .ant-menu-submenu:hover,
.ant-menu-horizontal:not(.ant-menu-dark) > .ant-menu-item-active,
.ant-menu-horizontal:not(.ant-menu-dark) > .ant-menu-submenu-active,
.ant-menu-horizontal:not(.ant-menu-dark) > .ant-menu-item-open,
.ant-menu-horizontal:not(.ant-menu-dark) > .ant-menu-submenu-open,
.ant-menu-horizontal:not(.ant-menu-dark) > .ant-menu-item-selected,
.ant-menu-horizontal:not(.ant-menu-dark) > .ant-menu-submenu-selected {
	color: <%= primary %> !important;
	border-bottom: 2px solid <%= primary %> !important;
}
.ant-menu-horizontal > .ant-menu-item a:hover {
	color: <%= primary %> !important;
}

.ant-menu-horizontal > .ant-menu-item-selected a {
	color: <%= primary %> !important;
}
.ant-menu-vertical .ant-menu-item::after,
.ant-menu-vertical-left .ant-menu-item::after,
.ant-menu-vertical-right .ant-menu-item::after,
.ant-menu-inline .ant-menu-item::after {
	border-right: 3px solid <%= primary %> !important;
}
.ant-menu-dark.ant-menu-horizontal > .ant-menu-item:hover {
	background-color: <%= primary %> !important;
}
.ant-menu-dark.ant-menu-dark:not(.ant-menu-horizontal) .ant-menu-item-selected {
	background-color: <%= primary %> !important;
}
.ant-menu.ant-menu-dark .ant-menu-item-selected,
.ant-menu-submenu-popup.ant-menu-dark .ant-menu-item-selected {
	background-color: <%= primary %> !important;
}
.ant-message-info .anticon,
.ant-message-loading .anticon {
	color: <%= primary %> !important;
}
.ant-modal-confirm-info .ant-modal-confirm-body > .anticon {
	color: <%= primary %> !important;
}
.anticon.ant-notification-notice-icon-info {
	color: <%= primary %> !important;
}
.ant-page-header-back-button {
	color: <%= primary %> !important;
}
.ant-pagination-item:hover {
	border-color: <%= primary %> !important;
}
.ant-pagination-item:focus-visible a,
.ant-pagination-item:hover a {
	color: <%= primary %> !important;
}
.ant-pagination-item-active {
	border-color: <%= primary %> !important;
}
.ant-pagination-item-active a {
	color: <%= primary %> !important;
}
.ant-pagination-jump-prev .ant-pagination-item-container .ant-pagination-item-link-icon,
.ant-pagination-jump-next .ant-pagination-item-container .ant-pagination-item-link-icon {
	color: <%= primary %> !important;
}
.ant-pagination-prev:focus-visible .ant-pagination-item-link,
.ant-pagination-next:focus-visible .ant-pagination-item-link,
.ant-pagination-prev:hover .ant-pagination-item-link,
.ant-pagination-next:hover .ant-pagination-item-link {
	color: <%= primary %> !important;
	border-color: <%= primary %> !important;
}
.ant-pagination-simple .ant-pagination-simple-pager input:hover {
	border-color: <%= primary %> !important;
}
.ant-radio-wrapper:hover .ant-radio,
.ant-radio:hover .ant-radio-inner,
.ant-radio-input:focus + .ant-radio-inner {
	border-color: <%= primary %> !important;
}
.ant-radio-checked::after {
	border: 1px solid <%= primary %> !important;
}
.ant-radio-inner::after {
	background-color: <%= primary %> !important;
}

.ant-radio-checked .ant-radio-inner {
	border-color: <%= primary %> !important;
}
.ant-radio-button-wrapper:hover {
	color: <%= primary %> !important;
}
.ant-radio-button-wrapper-checked:not(.ant-radio-button-wrapper-disabled) {
	color: #fff !important;
	border-color: <%= primary %> !important;
}
.ant-radio-button-wrapper-checked:not(.ant-radio-button-wrapper-disabled)::before {
	background-color: <%= primary %> !important;
}
.ant-radio-button-wrapper-checked:not(.ant-radio-button-wrapper-disabled):first-child {
	border-color: <%= primary %> !important;
}
.ant-radio-group-solid .ant-radio-button-wrapper-checked:not(.ant-radio-button-wrapper-disabled) {
	background: <%= primary %> !important;
	border-color: <%= primary %> !important;
}
.ant-result-info .ant-result-icon > .anticon {
	color: <%= primary %> !important;
}
.ant-select-item-option-selected:not(.ant-select-item-option-disabled) .ant-select-item-option-state {
	color: <%= primary %> !important;
}
.ant-slider-handle.ant-tooltip-open {
	border-color: <%= primary %> !important;
}
.ant-spin {
	color: <%= primary %> !important;
}
.ant-spin-dot-item {
	background-color: <%= primary %> !important;
}
.ant-steps-item-icon .ant-steps-icon {
	color: <%= primary %> !important;
}
.ant-steps-item-process .ant-steps-item-icon {
	border-color: <%= primary %> !important;
}
.ant-steps-item-process .ant-steps-item-icon > .ant-steps-icon {
	color: <%= primary %> !important;
}
.ant-steps-item-process .ant-steps-item-icon > .ant-steps-icon .ant-steps-icon-dot {
	background: <%= primary %> !important;
}
.ant-steps-item-process > .ant-steps-item-container > .ant-steps-item-icon {
	background: <%= primary %> !important;
}
.ant-steps-item-finish .ant-steps-item-icon {
	border-color: <%= primary %> !important;
}
.ant-steps-item-finish .ant-steps-item-icon > .ant-steps-icon {
	color: <%= primary %> !important;
}
.ant-steps-item-finish .ant-steps-item-icon > .ant-steps-icon .ant-steps-icon-dot {
	background: <%= primary %> !important;
}
.ant-steps-item-finish > .ant-steps-item-container > .ant-steps-item-tail::after {
	background-color: <%= primary %> !important;
}
.ant-steps-item-finish > .ant-steps-item-container > .ant-steps-item-content > .ant-steps-item-title::after {
	background-color: <%= primary %> !important;
}
.ant-steps
	.ant-steps-item:not(.ant-steps-item-active)
	> .ant-steps-item-container[role='button']:hover
	.ant-steps-item-description {
	color: <%= primary %> !important;
}
.ant-steps
	.ant-steps-item:not(.ant-steps-item-active):not(.ant-steps-item-process)
	> .ant-steps-item-container[role='button']:hover
	.ant-steps-item-icon {
	border-color: <%= primary %> !important;
}
.ant-steps
	.ant-steps-item:not(.ant-steps-item-active):not(.ant-steps-item-process)
	> .ant-steps-item-container[role='button']:hover
	.ant-steps-item-icon
	.ant-steps-icon {
	color: <%= primary %> !important;
}
.ant-steps-item-custom.ant-steps-item-process .ant-steps-item-icon > .ant-steps-icon {
	color: <%= primary %> !important;
}
.ant-steps-navigation .ant-steps-item::before {
	background-color: <%= primary %> !important;
}
.ant-switch-checked {
	background-color: <%= primary %> !important;
}
.ant-switch-checked .ant-switch-loading-icon {
	color: <%= primary %> !important;
}
.ant-table-column-sorter-up.active,
.ant-table-column-sorter-down.active {
	color: <%= primary %> !important;
}
.ant-table-filter-trigger.active {
	color: <%= primary %> !important;
}
.ant-table-row-expand-icon {
	color: <%= primary %> !important;
}
.ant-tabs-card > .ant-tabs-nav .ant-tabs-tab-active,
.ant-tabs-card > div > .ant-tabs-nav .ant-tabs-tab-active {
	color: <%= primary %> !important;
}
.ant-tabs-ink-bar {
	background: <%= primary %> !important;
}
.ant-tabs-tab.ant-tabs-tab-active .ant-tabs-tab-btn {
	color: <%= primary %> !important;
}
.ant-tag-checkable:not(.ant-tag-checkable-checked):hover {
	color: <%= primary %> !important;
}
.ant-tag-checkable-checked {
	background-color: <%= primary %> !important;
}
.ant-timeline-item-head-blue {
	color: <%= primary %> !important;
	border-color: <%= primary %> !important;
}
.ant-transfer-list-content-item-remove {
	color: <%= primary %> !important;
}
.ant-tree.ant-tree-directory .ant-tree-treenode-selected:hover::before,
.ant-tree.ant-tree-directory .ant-tree-treenode-selected::before {
	background: <%= primary %> !important;
}
.ant-tree-checkbox-wrapper:hover .ant-tree-checkbox-inner,
.ant-tree-checkbox:hover .ant-tree-checkbox-inner,
.ant-tree-checkbox-input:focus + .ant-tree-checkbox-inner {
	border-color: <%= primary %> !important;
}
.ant-tree-checkbox-checked::after {
	border: 1px solid <%= primary %> !important;
}
.ant-tree-checkbox-checked .ant-tree-checkbox-inner {
	background-color: <%= primary %> !important;
	border-color: <%= primary %> !important;
}
.ant-tree-checkbox-indeterminate .ant-tree-checkbox-inner::after {
	background-color: <%= primary %> !important;
}
.ant-tree-switcher-loading-icon {
	color: <%= primary %> !important;
}
.ant-tree-node-content-wrapper[draggable='true'] .ant-tree-drop-indicator {
	background-color: <%= primary %> !important;
}
.ant-tree-node-content-wrapper[draggable='true'] .ant-tree-drop-indicator::after {
	border: 2px solid <%= primary %> !important;
}
.ant-tree .ant-tree-treenode.drop-container > [draggable] {
	box-shadow: 0 0 0 2px <%= primary %> !important;
}
.ant-select-tree-checkbox-wrapper:hover .ant-select-tree-checkbox-inner,
.ant-select-tree-checkbox:hover .ant-select-tree-checkbox-inner,
.ant-select-tree-checkbox-input:focus + .ant-select-tree-checkbox-inner {
	border-color: <%= primary %> !important;
}

.ant-select-tree-checkbox-checked::after {
	border: 1px solid <%= primary %> !important;
}
.ant-select-tree-checkbox-checked .ant-select-tree-checkbox-inner {
	background-color: <%= primary %> !important;
	border-color: <%= primary %> !important;
}
.ant-table-row-expand-icon {
	color: <%= primary %> !important;
}
.ant-select-tree-checkbox-indeterminate .ant-select-tree-checkbox-inner::after {
	background-color: <%= primary %> !important;
}
.ant-select-tree-switcher-loading-icon {
	color: <%= primary %> !important;
}
.ant-select-tree-node-content-wrapper[draggable='true'] .ant-tree-drop-indicator {
	background-color: <%= primary %> !important;
}
.ant-select-tree-node-content-wrapper[draggable='true'] .ant-tree-drop-indicator::after {
	border: 2px solid <%= primary %> !important;
}
.ant-select-tree .ant-select-tree-treenode.drop-container > [draggable] {
	box-shadow: 0 0 0 2px <%= primary %> !important;
}
a.ant-typography,
.ant-typography a {
	color: <%= primary %> !important;
}
.ant-typography-copy {
	color: <%= primary %> !important;
}
.ant-upload.ant-upload-select-picture-card:hover {
	border-color: <%= primary %> !important;
}
.ant-menu-item-selected svg,
.ant-menu-item-active svg {
	fill: <%= primary %> !important;
}

/* lite colours */

.ant-alert-info {
	background-color: <%= lite1 %> !important;
	border: 1px solid <%= lite3 %> !important;
}
.ant-picker-calendar-full .ant-picker-panel .ant-picker-cell-selected .ant-picker-calendar-date,
.ant-picker-calendar-full .ant-picker-panel .ant-picker-cell-selected:hover .ant-picker-calendar-date,
.ant-picker-calendar-full .ant-picker-panel .ant-picker-cell-selected .ant-picker-calendar-date-today,
.ant-picker-calendar-full .ant-picker-panel .ant-picker-cell-selected:hover .ant-picker-calendar-date-today {
	background: <%= lite1 %> !important;
}
.ant-cascader-menu-item-active:not(.ant-cascader-menu-item-disabled),
.ant-cascader-menu-item-active:not(.ant-cascader-menu-item-disabled):hover {
	background-color: <%= lite1 %> !important;
}
.ant-picker-cell-in-view.ant-picker-cell-in-range::before {
	background: <%= lite1 %> !important;
}
.ant-picker-cell-in-view.ant-picker-cell-range-start:not(.ant-picker-cell-range-start-single)::before,
.ant-picker-cell-in-view.ant-picker-cell-range-end:not(.ant-picker-cell-range-end-single)::before {
	background: <%= lite1 %> !important;
}
.ant-picker-time-panel-column > li.ant-picker-time-panel-cell-selected .ant-picker-time-panel-cell-inner {
	background: <%= lite1 %> !important;
}
.ant-menu-item:active,
.ant-menu-submenu-title:active {
	background: <%= lite1 %> !important;
}
.ant-menu:not(.ant-menu-horizontal) .ant-menu-item-selected {
	background-color: <%= lite1 %> !important;
}
.ant-select-item-option-selected:not(.ant-select-item-option-disabled) {
	background-color: <%= lite1 %> !important;
}
.ant-table-tbody > tr.ant-table-row-selected > td {
	background: <%= lite1 %> !important;
}
.ant-transfer-list-content-item-checked {
	background-color: <%= lite1 %> !important;
}
.ant-tree-focused:not(:hover):not(.ant-tree-active-focused) {
	background: <%= lite1 %> !important;
}
.ant-select-tree-focused:not(:hover):not(.ant-select-tree-active-focused) {
	background: <%= lite1 %> !important;
}
.ant-tree .ant-tree-node-content-wrapper.ant-tree-node-selected {
	background-color: <%= lite2 %> !important;
}
.ant-select-tree .ant-select-tree-node-content-wrapper.ant-select-tree-node-selected {
	background-color: <%= lite2 %> !important;
}
.ant-slider-track {
	background-color: <%= lite3 %> !important;
}
.ant-slider-handle {
	border: solid 2px <%= lite3 %> !important;
}
.ant-slider:hover .ant-slider-track {
	background-color: <%= lite4 %> !important;
}
.ant-slider:hover .ant-slider-handle:not(.ant-tooltip-open) {
	border-color: <%= lite4 %> !important;
}
.ant-table-row-expand-icon:focus,
.ant-table-row-expand-icon:hover {
	color: <%= lite5 %> !important;
}
.ant-tabs > .ant-tabs-nav .ant-tabs-nav-add:hover,
.ant-tabs > div > .ant-tabs-nav .ant-tabs-nav-add:hover {
	color: <%= lite5 %> !important;
}
.ant-tabs-tab:hover {
	color: <%= lite5 %> !important;
}
.ant-transfer-list-content-item-remove:hover {
	color: <%= lite5 %> !important;
}
.ant-transfer-list-content-item-remove:hover {
	color: <%= lite5 %> !important;
}
a.ant-typography:focus,
.ant-typography a:focus,
a.ant-typography:hover,
.ant-typography a:hover {
	color: <%= lite5 %> !important;
}
.ant-typography-expand:focus,
.ant-typography-edit:focus,
.ant-typography-copy:focus,
.ant-typography-expand:hover,
.ant-typography-edit:hover,
.ant-typography-copy:hover {
	color: <%= lite5 %> !important;
}
.ant-upload.ant-upload-drag:not(.ant-upload-disabled):hover {
	border-color: <%= lite5 %> !important;
}
.ant-upload.ant-upload-drag p.ant-upload-drag-icon .anticon {
	color: <%= lite5 %> !important;
	font-size: 48px;
}
a:hover {
	color: <%= lite5 %> !important;
}
.ant-breadcrumb a:hover {
	color: <%= lite5 %> !important;
}
.ant-btn:hover,
.ant-btn:focus {
	color: <%= lite5 %> !important;
	border-color: <%= lite5 %> !important;
}
.ant-btn-primary:hover,
.ant-btn-primary:focus {
	color: #fff !important;
	background: <%= lite5 %> !important;
	border-color: <%= lite5 %> !important;
}
.ant-btn-group .ant-btn-primary:not(:first-child):not(:last-child) {
	border-right-color: <%= lite5 %> !important;
	border-left-color: <%= lite5 %> !important;
}
.ant-btn-group .ant-btn-primary:first-child:not(:last-child) {
	border-right-color: <%= lite5 %> !important;
}
.ant-btn-group .ant-btn-primary:last-child:not(:first-child),
.ant-btn-group .ant-btn-primary + .ant-btn-primary {
	border-left-color: <%= lite5 %> !important;
}
.ant-btn-ghost:hover,
.ant-btn-ghost:focus {
	color: <%= lite5 %> !important;
	border-color: <%= lite5 %> !important;
}
.ant-btn-dashed:hover,
.ant-btn-dashed:focus {
	color: <%= lite5 %> !important;
	border-color: <%= lite5 %> !important;
}
.ant-btn-link:hover,
.ant-btn-link:focus {
	color: <%= lite5 %> !important;
	border-color: <%= lite5 %> !important;
}
.ant-btn-text:focus {
	color: <%= lite5 %> !important;
	border-color: <%= lite5 %> !important;
}
.ant-btn-dangerous.ant-btn-link:hover,
.ant-btn-dangerous.ant-btn-link:focus {
	color: <%= lite5 %> !important;
	border-color: <%= lite5 %> !important;
}
.ant-btn-dangerous.ant-btn-text:hover,
.ant-btn-dangerous.ant-btn-text:focus {
	color: <%= lite5 %> !important;
	border-color: <%= lite5 %> !important;
}
.ant-btn-background-ghost.ant-btn-primary:hover,
.ant-btn-background-ghost.ant-btn-primary:focus {
	color: <%= lite5 %> !important;
	border-color: <%= lite5 %> !important;
}
.ant-btn-group-rtl.ant-btn-group .ant-btn-primary:last-child:not(:first-child),
.ant-btn-group-rtl.ant-btn-group .ant-btn-primary + .ant-btn-primary {
	border-right-color: <%= lite5 %> !important;
	border-left-color: #d9d9d9;
}
.ant-btn-group-rtl.ant-btn-group .ant-btn-primary:last-child:not(:first-child)[disabled],
.ant-btn-group-rtl.ant-btn-group .ant-btn-primary + .ant-btn-primary[disabled] {
	border-right-color: #d9d9d9;
	border-left-color: <%= lite5 %> !important;
}
.ant-cascader-picker:focus .ant-cascader-input {
	border-color: <%= lite5 %> !important;
}
.ant-cascader-picker-label:hover
	+ .ant-cascader-input:not(.ant-cascader-picker-disabled .ant-cascader-picker-label:hover + .ant-cascader-input) {
	border-color: <%= lite5 %> !important;
}
.ant-picker:hover,
.ant-picker-focused {
	border-color: <%= lite5 %> !important;
}
.ant-picker-focused {
	border-color: <%= lite5 %> !important;
}
.ant-picker-input > input:hover {
	border-color: <%= lite5 %> !important;
}
.ant-picker-input > input:focus,
.ant-picker-input > input-focused {
	border-color: <%= lite5 %> !important;
}
.ant-picker-today-btn:hover {
	color: <%= lite5 %> !important;
}
.ant-form-item-has-error .ant-transfer-list-search:not([disabled]):hover {
	border-color: <%= lite5 %> !important;
}
.ant-form-item-has-error .ant-transfer-list-search:not([disabled]):focus {
	border-color: <%= lite5 %> !important;
}
.ant-input-affix-wrapper:hover {
	border-color: <%= lite5 %> !important;
}
.ant-input-affix-wrapper:focus,
.ant-input-affix-wrapper-focused {
	border-color: <%= lite5 %> !important;
}
.ant-input-affix-wrapper:not(.ant-input-affix-wrapper-disabled):hover {
	border-color: <%= lite5 %> !important;
}
.ant-input:hover {
	border-color: <%= lite5 %> !important;
}
.ant-input:focus,
.ant-input-focused {
	border-color: <%= lite5 %> !important;
}
.ant-input-search .ant-input:hover,
.ant-input-search .ant-input:focus {
	border-color: <%= lite5 %> !important;
}
.ant-input-search .ant-input:hover + .ant-input-group-addon .ant-input-search-button:not(.ant-btn-primary),
.ant-input-search .ant-input:focus + .ant-input-group-addon .ant-input-search-button:not(.ant-btn-primary) {
	border-left-color: <%= lite5 %> !important;
}
.ant-input-search-rtl .ant-input:hover + .ant-input-group-addon .ant-input-search-button:not(.ant-btn-primary),
.ant-input-search-rtl .ant-input:focus + .ant-input-group-addon .ant-input-search-button:not(.ant-btn-primary) {
	border-right-color: <%= lite5 %> !important;
}
.ant-input-search-rtl > .ant-input-group > .ant-input-affix-wrapper:hover,
.ant-input-search-rtl > .ant-input-group > .ant-input-affix-wrapper-focused {
	border-right-color: <%= lite5 %> !important;
}
.ant-input-number:hover {
	border-color: <%= lite5 %> !important;
}
.ant-input-number:focus,
.ant-input-number-focused {
	border-color: <%= lite5 %> !important;
}
.ant-input-number-handler:hover .ant-input-number-handler-up-inner,
.ant-input-number-handler:hover .ant-input-number-handler-down-inner {
	color: <%= lite5 %> !important;
}
.ant-input-number:hover {
	border-color: <%= lite5 %> !important;
}
.ant-input-number-focused {
	border-color: <%= lite5 %> !important;
}
.ant-mentions:hover {
	border-color: <%= lite5 %> !important;
}
.ant-mentions:focus,
.ant-mentions-focused {
	border-color: <%= lite5 %> !important;
}
.ant-mentions-focused {
	border-color: <%= lite5 %> !important;
}
.ant-page-header-back-button:focus,
.ant-page-header-back-button:hover {
	color: <%= lite5 %> !important;
}
.ant-pagination-item-active:focus-visible,
.ant-pagination-item-active:hover {
	border-color: <%= lite5 %> !important;
}
.ant-pagination-item-active:focus-visible a,
.ant-pagination-item-active:hover a {
	color: <%= lite5 %> !important;
}
.ant-pagination-prev:hover button,
.ant-pagination-next:hover button {
	border-color: <%= lite5 %> !important;
}
.ant-pagination-options-quick-jumper input:hover {
	border-color: <%= lite5 %> !important;
}
.ant-pagination-options-quick-jumper input:focus,
.ant-pagination-options-quick-jumper input-focused {
	border-color: <%= lite5 %> !important;
}
.ant-radio-button-wrapper-checked:not(.ant-radio-button-wrapper-disabled):hover {
	color: #fff !important;
	border-color: <%= lite5 %> !important;
}
.ant-radio-group-solid .ant-radio-button-wrapper-checked:not(.ant-radio-button-wrapper-disabled):hover {
	background: <%= lite5 %> !important;
	border-color: <%= lite5 %> !important;
}
.ant-radio-button-wrapper-checked:not(.ant-radio-button-wrapper-disabled):hover::before {
	background-color: <%= lite5 %> !important;
}
.ant-radio-button-wrapper-checked:not([class*=' ant-radio-button-wrapper-disabled']).ant-radio-button-wrapper:first-child {
	border-right-color: <%= lite5 %> !important;
}
.ant-select-focused:not(.ant-select-disabled).ant-select:not(.ant-select-customize-input) .ant-select-selector {
	border-color: <%= lite5 %> !important;
}
.ant-select:not(.ant-select-disabled):hover .ant-select-selector {
	border-color: <%= lite5 %> !important;
}

/* dark colour */

a:active {
	color: <%= dark %> !important;
}

.ant-btn:active {
	color: <%= dark %> !important;
	border-color: <%= dark %> !important;
}

.ant-btn-primary:active {
	background: <%= dark %> !important;
	border-color: <%= dark %> !important;
}

.ant-btn-ghost:active {
	color: <%= dark %> !important;
	border-color: <%= dark %> !important;
}

.ant-btn-dashed:active {
	color: <%= dark %> !important;
	border-color: <%= dark %> !important;
}

.ant-btn-link:active {
	color: <%= dark %> !important;
	border-color: <%= dark %> !important;
}

.ant-btn-text,
.ant-btn-text:hover,
.ant-btn-text:focus,
.ant-btn-text:active,
.ant-btn-text {
	border: none !important;
	color: #585858 !important;
}

.ant-btn-dangerous.ant-btn-link:active {
	color: <%= dark %> !important;
	border-color: <%= dark %> !important;
}

.ant-btn-dangerous.ant-btn-text:active {
	color: <%= dark %> !important;
	border-color: <%= dark %> !important;
}

.ant-btn-background-ghost.ant-btn-primary:active {
	color: <%= dark %> !important;
	border-color: <%= dark %> !important;
}

.ant-picker-today-btn:active {
	color: <%= dark %> !important;
}

.ant-page-header-back-button:active {
	color: <%= dark %> !important;
}

.ant-radio-button-wrapper-checked:not(.ant-radio-button-wrapper-disabled):active {
	color: <%= dark %> !important;
	border-color: <%= dark %> !important;
}

.ant-radio-button-wrapper-checked:not(.ant-radio-button-wrapper-disabled):active::before {
	background-color: <%= dark %> !important;
}

.ant-radio-group-solid .ant-radio-button-wrapper-checked:not(.ant-radio-button-wrapper-disabled):active {
	background: <%= dark %> !important;
	border-color: <%= dark %> !important;
}

.ant-table-row-expand-icon:active {
	color: <%= dark %> !important;
}

.ant-tabs > div > .ant-tabs-nav .ant-tabs-nav-add:focus {
	color: <%= dark %> !important;
}

.ant-tabs-tab-btn:focus,
.ant-tabs-tab-remove:focus,
.ant-tabs-tab-btn:active,
.ant-tabs-tab-remove:active {
	color: <%= dark %> !important;
}

.ant-tag-checkable:active {
	background-color: <%= dark %> !important;
}

.ant-transfer-list-content-item-remove:active {
	color: <%= dark %> !important;
}

.ant-typography a:active {
	color: <%= dark %> !important;
}

.ant-typography-expand:active,
.ant-typography-edit:active,
.ant-typography-copy:active {
	color: <%= dark %> !important;
}

.ant-upload.ant-upload-drag.ant-upload-drag-hover:not(.ant-upload-disabled) {
	border-color: <%= dark %> !important;
}

.ag-theme-alpine .ag-checkbox-input-wrapper.ag-checked::after {
  color: <%= primary %> !important;
}
`;

const compiled = _.template(classes);

export { compiled };
