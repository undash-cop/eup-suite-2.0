/**
 * RoleUtils
 */
import _ from 'lodash';
import { ROLES_TO_IGNORE } from 'app-ui/config/rolesConfig';

export const getAssignedRoles = (realmRoles: string[], categoryMapping: Record<string, string[]>): string[] => {
	const epicRoles = _.without(realmRoles, ...ROLES_TO_IGNORE);
	let mappedRoles: string[] = [];
	_.forEach(epicRoles, (epicRole) => {
		mappedRoles.push(..._.get(categoryMapping, [epicRole], []));
	});
	mappedRoles = _.compact(_.uniq(mappedRoles));
	return mappedRoles || [];
};

export const getSpekiRoles = ({
	isAppAdmin,
	realmRoles,
	category,
	categoryMapping,
	settings,
}: {
	isAppAdmin: boolean;
	realmRoles: string[];
	category: string[];
	categoryMapping: Record<string, string[]>;
	settings: Record<string, any>;
}): string[] => {
	if (!settings.apply_role_filter) {
		return [];
	} else if (isAppAdmin || settings.default_category_for_unmapped === 'all') {
		return category || [];
	} else {
		const epicRoles = _.without(realmRoles, ...ROLES_TO_IGNORE);
		let roles: string[] = [];
		_.forEach(epicRoles, (epicRole) => {
			roles.push(..._.get(categoryMapping, [epicRole], []));
		});
		roles = _.compact(_.uniq(roles));
		return roles || [];
	}
};
