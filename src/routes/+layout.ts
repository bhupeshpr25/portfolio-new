import { injectSpeedInsights } from '@vercel/speed-insights/sveltekit';

injectSpeedInsights();

export function load({ url }) {
	return {
		url: url.pathname
	};
}
