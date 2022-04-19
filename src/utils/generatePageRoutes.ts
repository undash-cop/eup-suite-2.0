import { URL_CONFIG } from 'app-ui/config/menuconfig';
import _ from 'lodash';
import { generatePath } from 'react-router-dom';

interface IRouteParams {
	id: string;
	searchTerm?: string;
}

export const getBasePath = (): string => {
	return _.get(window, 'basePath', '').slice(0, -1);
};

const pageRoutes = () => {
	const basePath = getBasePath();
	return {
		dashboard: `${basePath}${URL_CONFIG.dashboard}`,
		search: `${basePath}${URL_CONFIG.search}`,
		manageDocuments: `${basePath}${URL_CONFIG.manageDocuments}`,
		addDocument: `${basePath}${URL_CONFIG.addDocument}`,
		settings: `${basePath}${URL_CONFIG.settings}`,
	};
};

export const generateSearchDocumentPath = ({ id, searchTerm }: IRouteParams, fullPath?: boolean) => {
	if (!id) {
		return '';
	}
	const basePath = getBasePath();
	const path = `${basePath}${generatePath(URL_CONFIG.document, { id, searchTerm })}`;
	if (fullPath) {
		return `${location.protocol}//${location.host}${path}`;
	}
	return path;
};

export const generateEditDocumentPath = (documentId: string, documentType: string, isNew = false, url: string) => {
	const basePath = getBasePath();
	const path = `${basePath}/edit-document/?document_id=${documentId}&document_type=${documentType}&uploaded=${
		isNew ? 1 : 0
	}&url=${url}`;
	return path;
};

export const createPath = (url: string) => {
	const basePath = getBasePath();
	return basePath === '/' ? url : `${basePath}${url}`;
};

export default pageRoutes;
