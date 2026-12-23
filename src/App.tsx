import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { MarketingShell } from '@/components/layout/MarketingShell';
import { AnalyticsManager } from '@/components/analytics/AnalyticsManager';
import { SeoManager } from '@/components/seo/SeoManager';
import { HomeDashboard } from '@/pages/app/HomeDashboard';
import { OnboardingPage } from '@/pages/app/OnboardingPage';
import { ProjectBoardPage } from '@/pages/app/ProjectBoardPage';
import { RequireAuth } from '@/pages/app/RequireAuth';
import {
	AtsCandidatePage,
	AtsCandidatesPage,
	AtsJobPage,
	AtsJobsPage,
	AtsSummaryPage,
} from '@/pages/app/AtsPages';
import {
	ClientsPage,
	FormsPage,
	InvoicesPage,
	LeadsPage,
	MarketingPage,
	SettingsPage,
} from '@/pages/app/growMoneyPeoplePages';
import { EstimatesPage } from '@/pages/app/EstimatesPage';
import { SchedulePage } from '@/pages/app/SchedulePage';
import { ProjectsPage, TasksPage, TimesheetsPage } from '@/pages/app/workPages';
import { AboutPage } from '@/pages/marketing/AboutPage';
import { AiPage } from '@/pages/marketing/AiPage';
import { ChangelogPage } from '@/pages/marketing/ChangelogPage';
import { ComparePage } from '@/pages/marketing/ComparePage';
import { ContactPage } from '@/pages/marketing/ContactPage';
import { CustomersPage } from '@/pages/marketing/CustomersPage';
import { DemoPage } from '@/pages/marketing/DemoPage';
import { FaqPage } from '@/pages/marketing/FaqPage';
import { KnowledgePage } from '@/pages/marketing/KnowledgePage';
import { FeaturesPage } from '@/pages/marketing/FeaturesPage';
import { GstPage } from '@/pages/marketing/GstPage';
import { HomePage } from '@/pages/marketing/HomePage';
import { IntegrationsPage } from '@/pages/marketing/IntegrationsPage';
import { PricingPage } from '@/pages/marketing/PricingPage';
import { PrivacyPage } from '@/pages/marketing/PrivacyPage';
import { SecurityPage } from '@/pages/marketing/SecurityPage';
import { SolutionsPage } from '@/pages/marketing/SolutionsPage';
import { StartPage } from '@/pages/marketing/StartPage';
import { TermsPage } from '@/pages/marketing/TermsPage';
import { WhatsAppPage } from '@/pages/marketing/WhatsAppPage';
import { BlogPage } from '@/pages/app/BlogPage';
import { DealsPage } from '@/pages/app/DealsPage';
import { PublicBookingPage } from '@/pages/public/PublicBookingPage';
import { PublicBlogIndexPage, PublicBlogPostPage } from '@/pages/public/PublicBlogPages';
import { PublicFormPage } from '@/pages/public/PublicFormPage';
import { PublicCareerJobPage, PublicCareersPage } from '@/pages/public/PublicCareersPages';

const queryClient = new QueryClient({
	defaultOptions: {
		queries: {
			retry: 1,
			staleTime: 15_000,
			refetchOnWindowFocus: false,
		},
	},
});

export default function App() {
	return (
		<QueryClientProvider client={queryClient}>
			<BrowserRouter>
				<SeoManager />
				<AnalyticsManager />
				<Routes>
					<Route element={<MarketingShell />}>
						<Route index element={<HomePage />} />
						<Route path="features" element={<FeaturesPage />} />
						<Route path="solutions" element={<SolutionsPage />} />
						<Route path="customers" element={<CustomersPage />} />
						<Route path="compare" element={<ComparePage />} />
					<Route path="demo" element={<DemoPage />} />
					<Route path="start" element={<StartPage />} />
					<Route path="ai" element={<AiPage />} />
					<Route path="whatsapp" element={<WhatsAppPage />} />
					<Route path="integrations" element={<IntegrationsPage />} />
					<Route path="pricing" element={<PricingPage />} />
					<Route path="gst" element={<GstPage />} />
					<Route path="security" element={<SecurityPage />} />
					<Route path="faq" element={<FaqPage />} />
					<Route path="knowledge" element={<KnowledgePage />} />
					<Route path="changelog" element={<ChangelogPage />} />
					<Route path="about" element={<AboutPage />} />
					<Route path="contact" element={<ContactPage />} />
					<Route path="privacy" element={<PrivacyPage />} />
					<Route path="terms" element={<TermsPage />} />
					</Route>

					<Route
						path="app"
						element={
							<RequireAuth>
								<AppShell />
							</RequireAuth>
						}
					>
						<Route index element={<HomeDashboard />} />
						<Route path="tasks" element={<TasksPage />} />
						<Route path="projects" element={<ProjectsPage />} />
						<Route path="projects/:projectId/board" element={<ProjectBoardPage />} />
						<Route path="timesheets" element={<TimesheetsPage />} />
						<Route path="leads" element={<LeadsPage />} />
						<Route path="deals" element={<DealsPage />} />
						<Route path="forms" element={<FormsPage />} />
						<Route path="blog" element={<BlogPage />} />
						<Route path="schedule" element={<SchedulePage />} />
						<Route path="marketing" element={<MarketingPage />} />
						<Route path="clients" element={<ClientsPage />} />
						<Route path="estimates" element={<EstimatesPage />} />
						<Route path="invoices" element={<InvoicesPage />} />
						<Route path="ats" element={<AtsSummaryPage />} />
						<Route path="ats/jobs" element={<AtsJobsPage />} />
						<Route path="ats/jobs/:jobId" element={<AtsJobPage />} />
						<Route path="ats/candidates" element={<AtsCandidatesPage />} />
						<Route path="ats/candidates/:candidateId" element={<AtsCandidatePage />} />
						<Route path="onboarding" element={<OnboardingPage />} />
						<Route path="settings" element={<SettingsPage />} />
					</Route>

					<Route path="f/:formId" element={<PublicFormPage />} />
					<Route path="careers/:orgId" element={<PublicCareersPage />} />
					<Route path="careers/:orgId/:jobId" element={<PublicCareerJobPage />} />
					<Route path="b/:pageId" element={<PublicBookingPage />} />
					<Route path="blog/:orgId" element={<PublicBlogIndexPage />} />
					<Route path="blog/:orgId/:slug" element={<PublicBlogPostPage />} />
					<Route path="ui/*" element={<Navigate to="/app" replace />} />
					<Route path="*" element={<Navigate to="/" replace />} />
				</Routes>
			</BrowserRouter>
		</QueryClientProvider>
	);
}
