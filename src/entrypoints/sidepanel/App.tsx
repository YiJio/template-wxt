// stays open next to the web page (Chrome and Edge: side panel, Firefox: sidebar)
// components
import { Button } from '@/components';
import { SnippetList } from '@/components/snippet-list/snippet-list';
// hooks
import { useStorageItem } from '@/hooks/use-storage-item';
import { useTheme } from '@/hooks/use-theme';
// storage
import { SnippetStorage, snippetsItem } from '@/storage/snippets.storage';

export default function App() {
	useTheme();
	const [snippets] = useStorageItem(snippetsItem);

	return (
		<main className='h-stack' style={{ padding: 'var(--space)' }}>
			<div className='h-row'>
				<h1>Saved text</h1>
				{Boolean(snippets?.length) && <Button variant='danger' onClick={() => SnippetStorage.clear()}>Clear all</Button>}
			</div>
			{/* the list updates by itself when something is saved from a page */}
			<SnippetList snippets={snippets ?? []} onRemove={SnippetStorage.remove} />
		</main>
	);
}
