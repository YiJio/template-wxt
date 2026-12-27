// settings page, opened from the extension's menu or the popup
// components
import { Button } from '@/components';
// hooks
import { useStorageItem } from '@/hooks/use-storage-item';
import { useTheme } from '@/hooks/use-theme';
// storage
import { settingsItem } from '@/storage/settings.storage';
import { SnippetStorage } from '@/storage/snippets.storage';
// types
import type { Settings } from '@/types';
// styles
import './styles.css';

export default function App() {
	useTheme();
	const [settings, setSettings] = useStorageItem(settingsItem);

	if (!settings) return null;

	// settings are saved the moment they change: no Save button needed
	const change = (patch: Partial<Settings>) => setSettings({ ...settings, ...patch });

	return (
		<main className='options h-stack'>
			<h1>Settings</h1>
			<label className='h-row'>
				<span>Show the toolbar when text is selected</span>
				<input type='checkbox' checked={settings.toolbar} onChange={(event) => change({ toolbar: event.target.checked })} />
			</label>
			<label className='h-row'>
				<span>Theme</span>
				<select value={settings.theme} onChange={(event) => change({ theme: event.target.value as Settings['theme'] })}>
					<option value='system'>Same as the browser</option>
					<option value='light'>Light</option>
					<option value='dark'>Dark</option>
				</select>
			</label>
			<Button variant='danger' onClick={() => SnippetStorage.clear()}>Delete all saved text</Button>
		</main>
	);
}
