/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	theme: {
		extend: {
			colors: {
				base: 'rgb(var(--color-bg) / <alpha-value>)',
				surface: 'rgb(var(--color-surface) / <alpha-value>)',
				primary: {
					DEFAULT: 'rgb(var(--color-primary) / <alpha-value>)',
					strong: 'rgb(var(--color-primary-strong) / <alpha-value>)',
				},
				accent: 'rgb(var(--color-accent) / <alpha-value>)',
				ink: 'rgb(var(--color-text) / <alpha-value>)',
			},
			fontFamily: {
				sans: ['Inter Variable', 'Inter', 'system-ui', 'sans-serif'],
				mono: ['JetBrains Mono Variable', 'JetBrains Mono', 'ui-monospace', 'monospace'],
			},
		},
	},
	plugins: [],
}
