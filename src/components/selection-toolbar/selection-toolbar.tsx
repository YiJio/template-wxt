// the small bar that appears above selected text on a web page
// packages
import { useEffect, useState } from 'react';
// hooks
import { useStorageItem } from '@/hooks/use-storage-item';
// storage
import { settingsItem } from '@/storage/settings.storage';
import { SnippetStorage } from '@/storage/snippets.storage';
// types
import type { SelectionPosition } from '@/types';
// utils
import { SelectionUtil } from '@/utils/selection.util';
// styles
import './styles.css';

interface Chosen {
	text: string;
	position: SelectionPosition;
}

export const SelectionToolbar = () => {
	const [settings] = useStorageItem(settingsItem);
	// states
	const [chosen, setChosen] = useState<Chosen | null>(null);
	const [message, setMessage] = useState('');

	useEffect(() => {
		// wait a moment: the selection is not final until the mouse or key is released
		const check = () => setTimeout(() => {
			const text = SelectionUtil.getText();
			const position = SelectionUtil.getPosition();
			setChosen(text && position ? { text, position } : null);
		}, 10);
		const hide = () => setChosen(null);

		document.addEventListener('mouseup', check);
		document.addEventListener('keyup', check);
		document.addEventListener('scroll', hide, true);
		return () => {
			document.removeEventListener('mouseup', check);
			document.removeEventListener('keyup', check);
			document.removeEventListener('scroll', hide, true);
		};
	}, []);

	if (!settings?.toolbar || !chosen) return null;

	const { text, position } = chosen;
	// above the text, or below it when there is no room
	const top = position.viewportTop > 48 ? position.viewportTop - 44 : position.viewportTop + position.height + 8;
	const left = Math.min(Math.max(position.viewportLeft + position.width / 2, 90), window.innerWidth - 90);

	const act = async (label: string, action: () => Promise<unknown> | unknown) => {
		await action();
		setMessage(label);
		setTimeout(() => {
			setMessage('');
			setChosen(null);
		}, 900);
	};

	// mousedown is stopped so that clicking a button does not clear the selection
	const button = (label: string, done: string, action: () => Promise<unknown> | unknown) => (
		<button className='selection-toolbar__button' onMouseDown={(event) => event.preventDefault()} onClick={() => act(done, action)}>{label}</button>
	);

	return (
		<div className='selection-toolbar' style={{ top, left }}>
			{message || (
				<>
					{button('Save', 'Saved', () => SnippetStorage.add({ text, url: location.href, title: document.title }))}
					{button('Copy', 'Copied', () => navigator.clipboard.writeText(text))}
					{button('Highlight', 'Done', () => SelectionUtil.highlight())}
				</>
			)}
		</div>
	);
};
