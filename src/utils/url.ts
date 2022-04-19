/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description URL utils
 */
import _ from 'lodash';

const getBasePath = (): string | undefined => {
	let path = _.get(window, 'basePath') as string;
	path = _.isString(path) ? path.slice(1, -1) : '';
	return _.isEmpty(path) ? undefined : path;
};

const basePath = getBasePath();

const createPath = (url: string): string => {
	return basePath ? `/${basePath}${url}` : url;
};

export { getBasePath, createPath };
