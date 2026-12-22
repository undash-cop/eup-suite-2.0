import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { MiraAvatar } from '@/components/help/MiraAvatar';
import { helpSuggestions, localHelpAnswer, type HelpChatReply } from '@/config/helpChat';
import { v2 } from '@/lib/api';
import { cn } from '@/lib/cn';

type ChatMessage = {
	role: 'user' | 'assistant';
	content: string;
	links?: HelpChatReply['links'];
};

export function HelpChat({ signedIn = false }: { signedIn?: boolean }) {
	const [open, setOpen] = useState(false);
	const [draft, setDraft] = useState('');
	const [pending, setPending] = useState(false);
	const [messages, setMessages] = useState<ChatMessage[]>([
		{
			role: 'assistant',
			content: 'Hi, I am Mira. Ask about signup, GST invoices, pricing, WhatsApp, or payments, and I will point you to the right screen.',
		},
	]);
	const endRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		endRef.current?.scrollIntoView({ block: 'end' });
	}, [messages, open, pending]);

	async function ask(question: string) {
		const text = question.trim();
		if (!text || pending) return;
		const nextMessages: ChatMessage[] = [...messages, { role: 'user', content: text }];
		setMessages(nextMessages);
		setDraft('');
		setPending(true);
		let answer: HelpChatReply;
		try {
			answer = await v2.helpChat(
				nextMessages.map((item) => ({ role: item.role, content: item.content })),
				signedIn,
			);
		} catch {
			answer = localHelpAnswer(text);
		}
		setMessages((current) => [...current, { role: 'assistant', content: answer.reply, links: answer.links }]);
		setPending(false);
	}

	return (
		<div className="fixed right-4 bottom-4 z-50 flex flex-col items-end gap-3">
			{open ? (
				<section
					aria-label="Mira help chat"
					className="flex h-[min(32rem,calc(100vh-6rem))] w-[min(24rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-[1.25rem] border border-line bg-paper shadow-[0_18px_50px_rgba(15,23,42,0.16)]"
				>
					<header className="flex items-center justify-between border-b border-line px-4 py-3">
						<div className="flex items-center gap-3">
							<MiraAvatar size={40} />
							<div>
								<p className="font-display text-sm font-bold">Mira</p>
								<p className="text-xs text-muted">AI help for using EUP Suite</p>
							</div>
						</div>
						<button type="button" className="text-sm font-semibold text-muted" onClick={() => setOpen(false)}>
							Close
						</button>
					</header>
					<div className="flex-1 space-y-3 overflow-y-auto px-4 py-3">
						{messages.map((message, index) => (
							<div
								key={`${message.role}-${index}`}
								className={cn('flex gap-2', message.role === 'user' ? 'justify-end' : 'justify-start')}
							>
								{message.role === 'assistant' ? <MiraAvatar size={28} /> : null}
								<div
									className={cn(
										'max-w-[85%] rounded-2xl px-3 py-2 text-sm leading-relaxed',
										message.role === 'user' ? 'bg-ink text-paper' : 'bg-canvas text-ink',
									)}
								>
								<p>{message.content}</p>
								{message.links?.length ? (
									<div className="mt-2 flex flex-wrap gap-2">
										{message.links.map((link) => (
											<Link
												key={link.href}
												to={link.href}
												className="text-xs font-semibold text-teal-deep underline"
												onClick={() => setOpen(false)}
											>
												{link.title}
											</Link>
										))}
									</div>
								) : null}
								</div>
							</div>
						))}
						{pending ? <p className="text-xs text-muted">Looking that up…</p> : null}
						<div ref={endRef} />
					</div>
					<div className="flex flex-wrap gap-2 border-t border-line px-4 py-2">
						{helpSuggestions.map((suggestion) => (
							<button
								key={suggestion}
								type="button"
								className="rounded-full border border-line px-2.5 py-1 text-[11px] font-semibold"
								onClick={() => void ask(suggestion)}
							>
								{suggestion}
							</button>
						))}
					</div>
					<form
						className="flex gap-2 border-t border-line p-3"
						onSubmit={(event) => {
							event.preventDefault();
							void ask(draft);
						}}
					>
						<input
							value={draft}
							onChange={(event) => setDraft(event.target.value)}
							placeholder="Ask a question"
							aria-label="Ask a question"
							className="min-w-0 flex-1 rounded-full border border-line bg-canvas px-3 py-2 text-sm outline-none"
						/>
						<button type="submit" className="rounded-full bg-ink px-3 py-2 text-sm font-semibold text-paper" disabled={pending}>
							Send
						</button>
					</form>
				</section>
			) : null}
			{open ? null : (
				<button
					type="button"
					className="flex items-center gap-2 rounded-full bg-ink py-1.5 pr-4 pl-1.5 text-sm font-semibold text-paper shadow-lg"
					aria-expanded={false}
					onClick={() => setOpen(true)}
				>
					<MiraAvatar size={32} />
					Ask Mira
				</button>
			)}
		</div>
	);
}
