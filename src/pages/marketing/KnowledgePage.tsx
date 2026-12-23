import { Link } from 'react-router-dom';
import { MarketingCta, MarketingHero } from '@/components/marketing/MarketingChrome';
import { knowledgeVideos } from '@/config/knowledge';
import { youtubeEmbedUrl } from '@/config/youtubeEmbed';

export function KnowledgePage() {
	const groups = [...new Set(knowledgeVideos.map((video) => video.group))];

	return (
		<>
			<MarketingHero
				eyebrow="Knowledge base"
				title="From signup to the daily company loop"
				body="Short videos with voiceovers for each module. Watch them here, or on YouTube once each video is uploaded and its link is added."
				align="center"
			/>
			<section className="bg-canvas section-pad">
				<div className="mx-auto max-w-6xl space-y-12 px-4 md:px-6">
					{groups.map((group) => (
						<div key={group}>
							<h2 className="font-display text-2xl font-bold tracking-tight">{group}</h2>
							<div className="mt-5 grid gap-5 md:grid-cols-2">
								{knowledgeVideos
									.filter((video) => video.group === group)
									.map((video) => {
										const embedUrl = youtubeEmbedUrl(video.youtubeUrl);
										return (
										<article key={video.id} id={video.id} className="rounded-[1.25rem] border border-line bg-paper p-4">
											<h3 className="font-display text-lg font-bold">{video.title}</h3>
											<p className="mt-1 text-sm text-muted">{video.summary}</p>
											<div className="mt-3 overflow-hidden rounded-xl bg-ink">
												{embedUrl ? (
													<iframe
														title={video.title}
														src={embedUrl}
														className="aspect-video w-full"
														allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
														allowFullScreen
													/>
												) : (
													<video className="aspect-video w-full" controls preload="metadata" src={video.file}>
														<track kind="captions" />
													</video>
												)}
											</div>
											<p className="mt-2 text-xs text-muted">
												{embedUrl
													? 'Playing from YouTube.'
													: 'Ready to upload to YouTube. The site plays this file until the YouTube link is added.'}
											</p>
										</article>
										);
									})}
							</div>
						</div>
					))}
					<p className="text-sm text-muted">
						New here?{' '}
						<Link to="/start" className="font-semibold text-ink underline">
							Walk the signup path
						</Link>
						.
					</p>
				</div>
			</section>
			<MarketingCta title="Open the workspace and follow the same steps" body="Sign in, set the company GSTIN, then use the module videos as the daily checklist." />
		</>
	);
}
