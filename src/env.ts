/**
 * Build-time environment variables for cross-site links.
 * Values are injected by the hosting platform (Vercel) and are never
 * hardcoded or committed. The build fails fast when one is missing.
 */
type EnvRecord = Record<string, string | undefined>;

function requiredEnvUrl(name: string): string {
	const value = (import.meta.env as EnvRecord)[name];
	if (typeof value !== "string" || value.trim().length === 0) {
		throw new Error(
			`Missing required build environment variable: ${name}. ` +
				`Set it in Vercel -> Settings -> Environment Variables (and in .env locally).`,
		);
	}
	return value.trim().replace(/\/+$/, "");
}

export const STUDIO_URL = requiredEnvUrl("STUDIO_URL");
export const LAVKA_URL = requiredEnvUrl("LAVKA_URL");
