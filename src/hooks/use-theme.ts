// applies the saved theme to a page of the extension (popup, side panel, options)
// packages
import { useEffect } from 'react';
// hooks
import { useStorageItem } from './use-storage-item';
// storage
import { settingsItem } from '@/storage/settings.storage';

export function useTheme() {
	const [settings] = useStorageItem(settingsItem);
	const theme = settings?.theme ?? 'system';

	useEffect(() => {
		document.documentElement.dataset.theme = theme;
	}, [theme]);
}
