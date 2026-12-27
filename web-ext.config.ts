// how `npm run dev` opens the browser. https://wxt.dev/guide/essentials/config/browser-startup.html
// packages
import { defineWebExtConfig } from 'wxt';

export default defineWebExtConfig({
	// keep your logins and settings between runs:
	// chromiumProfile: 'C:/dev/chrome-profile', keepProfileChanges: true,
	// firefoxProfile: 'C:/dev/firefox-profile', keepProfileChanges: true,
	// open a page you are working on:
	// startUrls: ['https://example.com'],
});
