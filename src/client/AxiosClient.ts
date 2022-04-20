/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Client
 */

import _ from 'lodash';
import axios, { AxiosError, AxiosRequestConfig, AxiosResponse } from 'axios';
import log from 'loglevel';
import { KeycloakInstance } from 'keycloak-js';

import config from 'config/client.config';

import { OrganizationApi } from 'client/api/Apis/organization-api';
import { SettingsApi } from 'client/api/Apis/settings-api';
import { UsersApi } from 'client/api/Apis/users-api';

// import { AccountApi } from '@penknife/common/openapi/Apis/account-api';
// import { ActivitiesApi } from '@penknife/common/openapi/Apis/activities-api';
// import { OpportunityApi } from 'common/openapi/Apis/opportunity-api';
// import { AppointmentSchedulerApi } from '@penknife/common/openapi/Apis/appointment-scheduler-api';
// import { AuditHistoryApi } from '@penknife/common/openapi/Apis/audit-history-api';
// import { CandidateApi } from '@penknife/common/openapi/Apis/candidate-api';
// import { ContactApi } from '@penknife/common/openapi/Apis/contact-api';
// import { CountryStatesApi } from '@penknife/common/openapi/Apis/country-states-api';
// import { DocumentApi } from '@penknife/common/openapi/Apis/document-api';
// import { ElasticSearchApi } from '@penknife/common/openapi/Apis/elastic-search-api';
// import { EntityDefinitionApi } from '@penknife/common/openapi/Apis/entity-definition-api';
// import { EntityGraphDefinitionApi } from '@penknife/common/openapi/Apis/entity-graph-definition-api';
// import { JobOrderApi } from '@penknife/common/openapi/Apis/job-order-api';
// import { JobSubmissionApi } from '@penknife/common/openapi/Apis/job-submission-api';
// import { KeycloakApi } from '@penknife/common/openapi/Apis/keycloak-api';
// import { LeadApi } from '@penknife/common/openapi/Apis/lead-api';
// import { ListOfValuesApi } from '@penknife/common/openapi/Apis/list-of-values-api';
// import { PlacementApi } from '@penknife/common/openapi/Apis/placement-api';
// import { SavedSearchApi } from '@penknife/common/openapi/Apis/saved-search-api';
// import { StaticListApi } from '@penknife/common/openapi/Apis/static-list-api';
// import { UpdateAttributesApi } from '@penknife/common/openapi/Apis/update-attributes-api';
// import { AccountContactApi } from '@penknife/common/openapi/Apis/account-contact-api';

class AxiosClient {
	minValidity!: number;
	keycloak!: KeycloakInstance;
	OrganizationApi!: OrganizationApi;
	SettingsApi!: SettingsApi;
	UsersApi!: UsersApi;
	// AccountApi!: AccountApi;
	// AccountContactApi!: AccountContactApi;
	// ActivitiesApi!: ActivitiesApi;
	// AppointmentSchedulerApi!: AppointmentSchedulerApi;
	// AuditHistoryApi!: AuditHistoryApi;
	// CandidateApi!: CandidateApi;
	// ContactApi!: ContactApi;
	// CountryStatesApi!: CountryStatesApi;
	// DocumentApi!: DocumentApi;
	// ElasticSearchApi!: ElasticSearchApi;
	// EntityDefinitionApi!: EntityDefinitionApi;
	// EntityGraphDefinitionApi!: EntityGraphDefinitionApi;
	// JobOrderApi!: JobOrderApi;
	// JobSubmissionApi!: JobSubmissionApi;
	// KeycloakApi!: KeycloakApi;
	// LeadApi!: LeadApi;
	// ListOfValuesApi!: ListOfValuesApi;
	// OpportunityApi!: OpportunityApi;
	// PlacementApi!: PlacementApi;
	// SavedSearchApi!: SavedSearchApi;
	// StaticListApi!: StaticListApi;
	// UpdateAttributesApi!: UpdateAttributesApi;

	init = (keycloak: KeycloakInstance, minValidity = 5): void => {
		this.keycloak = keycloak;
		this.minValidity = minValidity;

		const client = axios.create(config);
		const basePath = config.baseURL;
		client.interceptors.request.use(this.requestInterceptor, this.rejectInterceptor);
		client.interceptors.response.use(this.responseInterceptor, this.rejectInterceptor);
		this.OrganizationApi = new OrganizationApi(undefined, basePath, client);
		this.SettingsApi = new SettingsApi(undefined, basePath, client);
		this.UsersApi = new UsersApi(undefined, basePath, client);

		// this.AccountApi = new AccountApi(undefined, basePath, client);
		// this.AccountContactApi = new AccountContactApi(undefined, basePath, client);
		// this.ActivitiesApi = new ActivitiesApi(undefined, basePath, client);
		// this.AppointmentSchedulerApi = new AppointmentSchedulerApi(undefined, basePath, client);
		// this.AuditHistoryApi = new AuditHistoryApi(undefined, basePath, client);
		// this.CandidateApi = new CandidateApi(undefined, basePath, client);
		// this.ContactApi = new ContactApi(undefined, basePath, client);
		// this.CountryStatesApi = new CountryStatesApi(undefined, basePath, client);
		// this.DocumentApi = new DocumentApi(undefined, basePath, client);
		// this.ElasticSearchApi = new ElasticSearchApi(undefined, basePath, client);
		// this.EntityDefinitionApi = new EntityDefinitionApi(undefined, basePath, client);
		// this.EntityGraphDefinitionApi = new EntityGraphDefinitionApi(undefined, basePath, client);
		// this.JobOrderApi = new JobOrderApi(undefined, basePath, client);
		// this.JobSubmissionApi = new JobSubmissionApi(undefined, basePath, client);
		// this.KeycloakApi = new KeycloakApi(undefined, basePath, client);
		// this.LeadApi = new LeadApi(undefined, basePath, client);
		// this.ListOfValuesApi = new ListOfValuesApi(undefined, basePath, client);
		// this.OpportunityApi = new OpportunityApi(undefined, basePath, client);
		// this.PlacementApi = new PlacementApi(undefined, basePath, client);
		// this.SavedSearchApi = new SavedSearchApi(undefined, basePath, client);
		// this.StaticListApi = new StaticListApi(undefined, basePath, client);
		// this.UpdateAttributesApi = new UpdateAttributesApi(undefined, basePath, client);
	};

	requestInterceptor = async (requestConfig: AxiosRequestConfig): Promise<AxiosRequestConfig> => {
		try {
			await this.keycloak.updateToken(this.minValidity);
			if (_.isString(this.keycloak.token)) {
				_.setWith(requestConfig, 'headers.Authorization', `Bearer ${this.keycloak.token}`, Object);
			}
			// _.setWith(requestConfig, 'headers.X-B3-SpanId', nanoid.generateSpanID(), Object);
			// _.setWith(requestConfig, 'headers.X-B3-TraceId', nanoid.getTrackingID(), Object);
			return requestConfig;
		} catch (ex) {
			log.error('[AxiosInterceptor]', ex);
			this.keycloak.clearToken();
			return Promise.reject(requestConfig);
		}
	};

	responseInterceptor = (response: AxiosResponse): unknown => {
		const { data, headers } = response;

		if (data && data.status === 'Success') {
			return {
				...response,
				data: data.data,
			};
		}

		if (headers['content-type'] !== 'application/json') {
			return response;
		}

		log.error('[AxiosInterceptor] Not following response standard', response);
		return Promise.reject({
			...response,
			data: data.error,
		});
	};

	rejectInterceptor = (error: AxiosError): Promise<never> => {
		if (error.response) {
			log.error('[AxiosInterceptor]', error.response.status);
			switch (error.response.status) {
				case 400:
					log.error('[AxiosInterceptor] Bad Request');
					break;
				case 401:
					log.error('[AxiosInterceptor] UnAuthorized');
					void this.keycloak.logout();
					break;
				case 403:
					log.error('[AxiosInterceptor] Forbidden');
					break;
				case 404:
					log.error('[AxiosInterceptor] Not Found');
					break;
			}
		}
		return Promise.reject(error);
	};
}

export default AxiosClient;
