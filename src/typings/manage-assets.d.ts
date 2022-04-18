declare namespace ManageDocumentsNS {
	type IModalType = 'delete' | 'copy' | string;

	type IDrawerType = 'add' | 'edit' | string;
	interface IDocument2 {
		application: string;
		search_engine_document_id: string;
		status: StatusEnum;
		document_type: string;
		title: string;
		file_name: string;
		upvotes: number;
		downvotes: number;
		upvoted_users: string[];
		downvoted_users: string[];
	}

	type IDocument = import('app-ui/client/api').FindResponseModel;

	interface IProps {
		selectedDocument: any;
		modalVisibility: boolean;
		modalType: IModalType;
		modalVisible: boolean;
		selectedDocumentToView: SearchDocumentNS.IDocument;
		feedbackModalVisible: boolean;
		filters: any;
		sort: any;
		pageSize: any;
		originalDocumentList: any[];
		filteredDocumentList: any[];
		showKanban: boolean;
		recentUpdated: any;
	}
	interface IPropsPageSize {
		[key: string]: boolean | number;
	}
	interface IActions {
		setSelectedDocument: (selectedDocument: string[]) => { selectedDocument };
		setModalVisibility: (
			modalType: IModalType,
			modalVisibility: boolean,
			selectedDocument: string[],
		) => {
			modalType;
			modalVisibility;
			selectedDocument;
		};
		setSelectedDocumentToView: (data: SearchDocumentNS.IDocument) => { data };
		closeModal: () => void;
		setFeedbackModalVisible: (feedbackModalVisible: boolean) => { feedbackModalVisible };
		setFilters: (filters: ManageDocumentsNS.IFilter) => { filters };
		setSort: (sort: ManageDocumentsNS.ISort[]) => { sort };
		setPageSize: (pageSize: number) => { pageSize: number };
		setOriginalDocumentList: (originalDocumentList: any[]) => { originalDocumentList };
		setFilteredDocumentList: (filteredDocumentList: any[]) => { filteredDocumentList };
		setShowKanban: (show: boolean) => { show };
		setRecentUpdated: (recent: any) => { recent };
	}

	type StatusEnum = import('app-ui/client/api').StatusEnum;
	interface IFilter {
		[key: string]: any;
	}

	interface ISort {
		colId: string;
		sort: string;
	}
	interface UpdateStatusParams {
		selectedDocument: ManageDocumentsNS.IDocument[];
		status: StatusEnum;
	}

	interface ICategoryItem {
		id: string;
		code: string;
		name: string;
		categoryitemstype: string;
		active: boolean;
		categoryname: string;
		is_default: boolean;
	}

	interface IField {
		field: string;
		display_name: string;
		is_system: boolean;
		is_required: boolean;
		category_items: ICategoryItem[];
		ui_field_type: string;
		required: boolean;
		use_for_search: boolean;
		description: string;
	}

	interface IColumnProps {
		ratingEnabled: boolean;
		fieldsInfo: IField[];
	}

	interface BulKModalProps {
		allDocument?: ManageDocumentsNS.IDocument[];
		modalVisibility: boolean;
		selectedDocument: string[];
		modalType: IModalType;
		documentList: IDocument[];
		onClose: () => void;
	}
	interface IConfirmModalProps extends BulKModalProps {
		isSubmiting: boolean;
		onDelete: () => void;
	}

	interface IDrawerProps extends ITrackerHOC {
		brandName: string;
		drawerType: IDrawerType;
		drawerVisibility: boolean;
		drawerDocument: ManageDocumentsNS.IDocument;
		launchedFromEpic: boolean;
		submitLoader: boolean;
		subtitles?: string[];
		submitFormData: (params: IUpdateDocumentModel) => void;
		closeDrawer: () => void;
		applications: string[];
		loadingApplications: boolean;
		spekiRoles: string[];
		applyRoleFilter: boolean;
		shouldEnableMatomo: boolean;
	}

	interface IDrawerState {
		isChanged: boolean;
		isFileSelected: boolean;
		showSubtitleForm: boolean;
		isSubtitleSelected: boolean;
	}

	interface IFormData {
		application: string;
		title: string;
		file: File;
		closedCaption?: File;
		subtitleLanguage?: string;
		roles?: string[];
	}

	interface IUpdateDocumentModel {
		formData: Record<string, any>;
		selectedDocument: ManageDocumentsNS.IDocument;
		mediaType: string;
		deletedCaptions: string[];
	}

	interface IUpdateDocumentMeta {
		formData: Record<string, any>;
		selectedDocument: SearchDocumentNS.IDocument;
	}

	interface ITitle {
		disabled?: boolean;
		show?: boolean;
		record: SearchDocumentNS.IDocument;
		showInBuiltButton?: boolean;
		onClose?: () => void;
	}

	interface IFeedbackModel {
		docId: string;
		text: string;
	}
}
