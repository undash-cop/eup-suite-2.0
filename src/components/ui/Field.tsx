import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

export function Field({
	label,
	children,
	className,
}: {
	label: string;
	children: ReactNode;
	className?: string;
}) {
	return (
		<label className={cn('block space-y-1.5', className)}>
			<span className="text-xs font-semibold tracking-wide text-muted">{label}</span>
			{children}
		</label>
	);
}

const control =
	'w-full rounded-[var(--radius-control)] border border-line bg-paper px-3 py-2.5 text-sm text-ink outline-none transition-[border-color,box-shadow] focus:border-teal focus:shadow-[0_0_0_3px_rgba(30,200,178,0.18)]';

export function Input(props: InputHTMLAttributes<HTMLInputElement>) {
	return <input {...props} className={cn(control, props.className)} />;
}

export function Textarea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
	return <textarea {...props} className={cn(control, 'min-h-[96px] resize-y', props.className)} />;
}

export function Select(props: SelectHTMLAttributes<HTMLSelectElement>) {
	return <select {...props} className={cn(control, props.className)} />;
}
