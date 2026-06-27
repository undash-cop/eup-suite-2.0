import React, { useEffect, useMemo, useState } from 'react';
import { Input, Modal, List, Tag, Typography, Empty } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { generatePath } from 'react-router';
import classNames from 'classnames';
import _ from 'lodash';
import { useValues } from 'kea';

import appLogic from 'logics/appLogic';
import useContacts from 'hooks/useContacts';
import useTasks from 'hooks/useTasks';
import useProjects from 'hooks/useProjects';
import useForms from 'hooks/useForms';
import useModuleAccess from 'hooks/useModuleAccess';
import { ENTITY } from 'utils/constants';

interface SearchResult {
	key: string;
	type: string;
	title: string;
	subtitle?: string;
	to: string;
}

const isMacPlatform = () =>
	typeof navigator !== 'undefined' && /Mac|iPhone|iPod|iPad/.test(navigator.platform);

const AdminSearchModal: React.FC<{ open: boolean; onClose: () => void }> = ({ open, onClose }) => {
	const navigate = useNavigate();
	const [query, setQuery] = useState('');
	const [activeIndex, setActiveIndex] = useState(0);
	const { userDetails } = useValues(appLogic);
	const { canViewContacts, canViewTasks, canViewProjects, canViewForms } = useModuleAccess();

	const contactsResult = useContacts();
	const tasksResult = useTasks();
	const projectsResult = useProjects();
	const formsResult = useForms();

	useEffect(() => {
		if (!open) {
			setQuery('');
			setActiveIndex(0);
		}
	}, [open]);

	const results = useMemo(() => {
		const q = query.trim().toLowerCase();
		if (!q) {
			return [];
		}

		const items: SearchResult[] = [];

		if (canViewContacts) {
			_.forEach(contactsResult.data, (contact) => {
				const haystack = [contact.fullname, contact.email1, contact.phone1, _.get(contact, 'company.name')]
					.filter(Boolean)
					.join(' ')
					.toLowerCase();
				if (haystack.includes(q) && contact.id) {
					items.push({
						key: `contact-${contact.id}`,
						type: 'Contact',
						title: contact.fullname || 'Contact',
						subtitle: contact.email1 || undefined,
						to: generatePath(ENTITY.contact.url, { id: String(contact.id) }),
					});
				}
			});
		}

		if (canViewTasks) {
			_.forEach(tasksResult.data, (task) => {
				const haystack = [task.title, task.description, task.activitytype].filter(Boolean).join(' ').toLowerCase();
				if (haystack.includes(q)) {
					items.push({
						key: `task-${task.id ?? task.title}`,
						type: 'Task',
						title: task.title || 'Task',
						subtitle: task.activitytype || undefined,
						to: '/ui/task_and_events',
					});
				}
			});
		}

		if (canViewProjects) {
			_.forEach(projectsResult.data, (project) => {
				const haystack = [project.name, project.description, project.owner].filter(Boolean).join(' ').toLowerCase();
				if (haystack.includes(q)) {
					items.push({
						key: `project-${project.id ?? project.name}`,
						type: 'Project',
						title: project.name || 'Project',
						subtitle: project.owner || undefined,
						to: '/ui/development/projects',
					});
				}
			});
		}

		if (canViewForms) {
			_.forEach(formsResult.data, (form) => {
				const haystack = [form.title, form.createdby].filter(Boolean).join(' ').toLowerCase();
				if (haystack.includes(q) && form.id) {
					items.push({
						key: `form-${form.id}`,
						type: 'Form',
						title: form.title || 'Form',
						subtitle: form.ispublished ? 'Published' : 'Draft',
						to: '/ui/web_hosting/forms_and_responses',
					});
				}
			});
		}

		return _.take(items, 12);
	}, [
		query,
		canViewContacts,
		canViewTasks,
		canViewProjects,
		canViewForms,
		contactsResult.data,
		tasksResult.data,
		projectsResult.data,
		formsResult.data,
	]);

	useEffect(() => {
		setActiveIndex(0);
	}, [query, results.length]);

	const isLoading =
		(canViewContacts && contactsResult.isLoading) ||
		(canViewTasks && tasksResult.isLoading) ||
		(canViewProjects && projectsResult.isLoading) ||
		(canViewForms && formsResult.isLoading);

	const handleSelect = (item: SearchResult) => {
		onClose();
		navigate(item.to);
	};

	const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
		if (!results.length) {
			return;
		}

		if (event.key === 'ArrowDown') {
			event.preventDefault();
			setActiveIndex((index) => (index + 1) % results.length);
		} else if (event.key === 'ArrowUp') {
			event.preventDefault();
			setActiveIndex((index) => (index - 1 + results.length) % results.length);
		} else if (event.key === 'Enter') {
			event.preventDefault();
			const selected = results[activeIndex];
			if (selected) {
				handleSelect(selected);
			}
		}
	};

	return (
		<Modal
			title={`Search · ${userDetails?.name || 'EUP'}`}
			open={open}
			footer={null}
			onCancel={onClose}
			className='eup-admin-search-modal'
			destroyOnClose
		>
			<Input
				autoFocus
				size='large'
				prefix={<SearchOutlined style={{ color: '#94a3b8' }} />}
				placeholder='Search contacts, tasks, projects, forms…'
				value={query}
				onChange={(event) => setQuery(event.target.value)}
				onKeyDown={handleInputKeyDown}
			/>
			<div className='eup-admin-search-results'>
				{!query.trim() ? (
					<Typography.Paragraph type='secondary' className='eup-admin-search-hint'>
						Search across contacts, tasks, projects, and forms in your workspace. Use ↑↓ to navigate, Enter to
						open.
					</Typography.Paragraph>
				) : isLoading ? (
					<Typography.Paragraph type='secondary'>Searching…</Typography.Paragraph>
				) : results.length ? (
					<List
						dataSource={results}
						renderItem={(item, index) => (
							<List.Item
								className={classNames('eup-admin-search-item', index === activeIndex && 'is-active')}
								onClick={() => handleSelect(item)}
								onMouseEnter={() => setActiveIndex(index)}
							>
								<List.Item.Meta
									title={
										<span>
											<Tag className='eup-admin-search-tag'>{item.type}</Tag> {item.title}
										</span>
									}
									description={item.subtitle}
								/>
							</List.Item>
						)}
					/>
				) : (
					<Empty description='No matches found' image={Empty.PRESENTED_IMAGE_SIMPLE} />
				)}
			</div>
		</Modal>
	);
};

const AdminSearch: React.FC = () => {
	const [open, setOpen] = useState(false);
	const shortcutLabel = isMacPlatform() ? '⌘K' : 'Ctrl+K';

	useEffect(() => {
		const onKeyDown = (event: KeyboardEvent) => {
			if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
				event.preventDefault();
				setOpen(true);
			}
		};
		window.addEventListener('keydown', onKeyDown);
		return () => window.removeEventListener('keydown', onKeyDown);
	}, []);

	return (
		<>
			<button
				type='button'
				className='eup-admin-search-trigger'
				onClick={() => setOpen(true)}
				aria-label='Search workspace'
			>
				<SearchOutlined />
				<span>Search workspace…</span>
				<kbd>{shortcutLabel}</kbd>
			</button>
			{open ? <AdminSearchModal open={open} onClose={() => setOpen(false)} /> : null}
		</>
	);
};

export default AdminSearch;
