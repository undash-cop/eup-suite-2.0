/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description URL utils
 */
import _ from 'lodash';

const getBasename = (): string => {
	const wBranchname = _.get(window, 'branchname');
	const wBasename = _.get(window, 'basename');
	const basename = _.compact([wBranchname, wBasename]);
	return `/${_.join(basename, '/')}`;
};

const getBaseUrl = (): string => {
	const basename = getBasename();
	return basename === '/' ? '' : basename;
};


const getBasePath = (): string | undefined => {
	const rawPath = (window as Window & { basePath?: string }).basePath;
	const path = typeof rawPath === 'string' ? rawPath.slice(1, -1) : '';
	return _.isEmpty(path) ? undefined : path;
};

const basePath = getBasePath();

const createPath = (url: string): string => {
	return basePath ? `/${basePath}${url}` : url;
};

export { getBasename, getBaseUrl, getBasePath, createPath };
