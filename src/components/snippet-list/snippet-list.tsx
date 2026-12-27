// saved snippets, newest first
// components
import { Button } from '../primitives/button/button';
// types
import type { Snippet } from '@/types';
// utils
import { DateUtil } from '@/utils/date.util';
// styles
import './styles.css';

interface SnippetListProps {
	snippets: Snippet[];
	onRemove: (id: string) => void;
}

export const SnippetList = ({ snippets, onRemove }: SnippetListProps) => {
	if (!snippets.length) return <p className='h-muted'>Nothing saved yet. Select text on a web page and press Save.</p>;

	return (
		<ul className='snippet-list'>
			{snippets.map((snippet) => (
				<li key={snippet.id} className='snippet-list__item'>
					<p className='snippet-list__text'>{snippet.text}</p>
					<a className='snippet-list__source h-muted' href={snippet.url} target='_blank' rel='noreferrer'>{snippet.title || snippet.url}</a>
					<div className='h-row'>
						<span className='h-muted'>{DateUtil.format(snippet.createdAt)}</span>
						<span>
							<Button variant='outline' onClick={() => navigator.clipboard.writeText(snippet.text)}>Copy</Button>{' '}
							<Button variant='danger' onClick={() => onRemove(snippet.id)}>Delete</Button>
						</span>
					</div>
				</li>
			))}
		</ul>
	);
};
