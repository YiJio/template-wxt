// keeps a component in step with a saved value, even when another popup, tab or the background changes it
// packages
import { useEffect, useState } from 'react';
import type { WxtStorageItem } from 'wxt/utils/storage';

export function useStorageItem<T>(item: WxtStorageItem<T, Record<string, never>>) {
	const [value, setValue] = useState<T | null>(null);

	useEffect(() => {
		let active = true;
		item.getValue().then((saved) => active && setValue(saved));
		const unwatch = item.watch((next) => setValue(next));
		return () => {
			active = false;
			unwatch();
		};
	}, [item]);

	return [value, (next: T) => item.setValue(next)] as const;
}
