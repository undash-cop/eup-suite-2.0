/**
 * LogicUtils
 */

import _ from 'lodash';
import { APP_ADMIN_ROLE } from 'app-ui/config/rolesConfig';

/**
 * gets the specified value using key
 *
 * @param key
 * @param defaults
 */
const get = <T>(key: string, defaults?: T) => {
	return (state: T, payload: Record<string, T>): T => {
		return _.get(payload, key, !_.isUndefined(defaults) ? defaults : state);
	};
};

/**
 * creates an object from specified keys
 *
 * @param key
 * @param keys
 */
const pick = <T, K extends keyof T>(keys: K[]) => {
	return (__: T, payload: { [k in K]: T[k] }): { [k in K]: T[k] } => {
		return _.pick(payload, keys);
	};
};

/**
 * creates an object from specified keys
 *
 * @param key
 * @param keys
 */
const findAccess = (key: string) => {
	return (__: boolean, params: Record<string, any>): boolean => {
		const realmRoles = _.get(params, ['userDetails', 'realmRoles'], []);
		return _.includes(realmRoles, key) || _.includes(realmRoles, APP_ADMIN_ROLE);
	};
};

export { get, pick, findAccess };
