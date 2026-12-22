import { useMemo, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Field, Input, Textarea } from '@/components/ui/Field';
import { Modal } from '@/components/ui/Modal';
import { ModulePage } from '@/components/ui/ModulePage';
import { runtime } from '@/config/runtime';
import { apiErrorMessage, v2, type BlogPost, type Organization } from '@/lib/api';
import { useApiMutation, useSafeQuery } from '@/lib/query';

function pixelSnippet(orgId: string): string {
	return `<script src="${window.location.origin}/embed/pixel.js" data-eup-site="${orgId}" async></script>`;
}

export function BlogPage() {
	const { data = [], isLoading } = useSafeQuery(['blog-posts'], v2.blogPosts, [] as BlogPost[]);
	const org = useSafeQuery(['organization'], v2.organization, { legal_name: '' } as Organization);
	const create = useApiMutation(v2.createBlogPost, ['blog-posts']);
	const update = useApiMutation(
		({ id, ...body }: { id: string } & Partial<BlogPost>) => v2.updateBlogPost(id, body),
		['blog-posts'],
	);
	const remove = useApiMutation(v2.deleteBlogPost, ['blog-posts']);
	const [open, setOpen] = useState(false);
	const [editing, setEditing] = useState<BlogPost | null>(null);
	const [title, setTitle] = useState('');
	const [slug, setSlug] = useState('');
	const [excerpt, setExcerpt] = useState('');
	const [body, setBody] = useState('');
	const [copied, setCopied] = useState<string | null>(null);
	const [blogError, setBlogError] = useState('');

	const orgId = org.data?.id;
	const sitemapUrl = orgId ? `${runtime.apiRoot()}/public/sites/${orgId}/sitemap.xml` : '';
	const publicIndex = orgId ? `${window.location.origin}/blog/${orgId}` : '';

	const openCreate = () => {
		setEditing(null);
		setTitle('');
		setSlug('');
		setExcerpt('');
		setBody('');
		setOpen(true);
	};

	const openEdit = (post: BlogPost) => {
		setEditing(post);
		setTitle(post.title);
		setSlug(post.slug);
		setExcerpt(post.excerpt ?? '');
		setBody(post.body ?? '');
		setOpen(true);
	};

	const copy = (label: string, value: string) => {
		void navigator.clipboard.writeText(value).then(() => {
			setCopied(label);
			window.setTimeout(() => setCopied(null), 2000);
		});
	};

	const toolbar = useMemo(
		() =>
			orgId ? (
				<div className="data-panel space-y-3 px-4 py-4">
					<p className="text-sm font-semibold">Website measurement and SEO</p>
					<p className="text-xs text-muted">
						Paste the pixel on the client site for page views and form impressions. Published posts
						and forms are listed in the sitemap.
					</p>
					<div className="flex flex-wrap gap-2">
						<Button variant="ghost" onClick={() => copy('pixel', pixelSnippet(orgId))}>
							{copied === 'pixel' ? 'Pixel copied' : 'Copy site pixel'}
						</Button>
						<Button variant="ghost" onClick={() => copy('blog', publicIndex)}>
							{copied === 'blog' ? 'Blog link copied' : 'Copy public blog'}
						</Button>
						<Button variant="ghost" onClick={() => copy('sitemap', sitemapUrl)}>
							{copied === 'sitemap' ? 'Sitemap copied' : 'Copy sitemap URL'}
						</Button>
					</div>
				</div>
			) : null,
		[copied, orgId, publicIndex, sitemapUrl],
	);

	return (
		<>
			<ModulePage
				eyebrow="Grow"
				title="Blog & SEO"
				description="Publish short posts with a public URL, excerpt, and sitemap entry. Not a full CMS."
				actionLabel="New post"
				onAction={openCreate}
				toolbar={toolbar}
				isEmpty={!isLoading && !data.length}
				emptyTitle="No posts yet"
				emptyBody="Write a post, publish it, then share /blog/{org}/{slug}."
			>
				{blogError ? <p className="mb-3 text-sm text-red-800">{blogError}</p> : null}
				<div className="space-y-3">
					{data.map((post) => (
						<div
							key={post.id}
							className="flex flex-wrap items-center justify-between gap-3 data-panel px-4 py-4"
						>
							<div>
								<p className="font-semibold">{post.title}</p>
								<p className="text-xs text-muted">
									<span className="status-chip mr-2" data-tone={post.status === 'published' ? 'ok' : 'neutral'}>
										{post.status === 'published' ? 'Published' : 'Draft'}
									</span>
									/{post.slug}
								</p>
							</div>
							<div className="flex flex-wrap gap-2">
								{orgId && post.status === 'published' ? (
									<Button
										variant="ghost"
										onClick={() => copy(post.id, `${window.location.origin}/blog/${orgId}/${post.slug}`)}
									>
										{copied === post.id ? 'Link copied' : 'Copy link'}
									</Button>
								) : null}
								<Button variant="ghost" onClick={() => openEdit(post)}>
									Edit
								</Button>
								<Button
									variant="ghost"
									onClick={() => {
										setBlogError('');
										void update
											.mutateAsync({
												id: post.id,
												status: post.status === 'published' ? 'draft' : 'published',
											})
											.catch((err: unknown) =>
												setBlogError(apiErrorMessage(err, 'Could not update this post')),
											);
									}}
								>
									{post.status === 'published' ? 'Unpublish' : 'Publish'}
								</Button>
								<Button
									variant="ghost"
									onClick={() => {
										if (!window.confirm(`Delete post “${post.title}”?`)) return;
										setBlogError('');
										void remove.mutateAsync(post.id).catch((err: unknown) =>
											setBlogError(apiErrorMessage(err, 'Could not delete this post')),
										);
									}}
								>
									Delete
								</Button>
							</div>
						</div>
					))}
				</div>
			</ModulePage>
			{open ? (
				<Modal
					title={editing ? `Edit · ${editing.title}` : 'New post'}
					size="lg"
					onClose={() => setOpen(false)}
					busy={create.isPending || update.isPending}
					onSubmit={async () => {
						const payload = {
							title: title.trim(),
							slug: slug.trim() || undefined,
							excerpt: excerpt.trim(),
							body,
							status: editing?.status ?? 'draft',
						};
						if (!payload.title) return;
						setBlogError('');
						try {
							if (editing) await update.mutateAsync({ id: editing.id, ...payload });
							else await create.mutateAsync(payload);
							setOpen(false);
						} catch (err) {
							setBlogError(apiErrorMessage(err, 'Could not save this post'));
						}
					}}
				>
					<div className="space-y-3">
						{blogError ? <p className="text-sm text-red-800">{blogError}</p> : null}
						<Field label="Title">
							<Input value={title} onChange={(e) => setTitle(e.target.value)} required />
						</Field>
						<Field label="Slug">
							<Input
								value={slug}
								onChange={(e) => setSlug(e.target.value)}
								placeholder="auto from title"
							/>
						</Field>
						<Field label="Excerpt">
							<Input value={excerpt} onChange={(e) => setExcerpt(e.target.value)} />
						</Field>
						<Field label="Body">
							<Textarea value={body} onChange={(e) => setBody(e.target.value)} rows={10} />
						</Field>
					</div>
				</Modal>
			) : null}
		</>
	);
}
