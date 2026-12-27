// small saved values. `local:` stays on this browser; use `sync:` to follow the person's account
// (Chrome and Edge sync by default; Firefox needs a signed-in account)
// packages
import { storage } from '#imports';
// types
import type { Settings } from '@/types';

export const settingsItem = storage.defineItem<Settings>('local:settings', {
	fallback: { toolbar: true, theme: 'system' },
});
