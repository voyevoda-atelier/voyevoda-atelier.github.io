// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightBlog from 'starlight-blog';

export default defineConfig({
	site: 'https://voyevoda-atelier.github.io',
	integrations: [
		starlight({
			title: 'Atelier Voyevoda',
			description:
				'Hobby ports of visual novels to phones, with the documentation of how each one was done.',
			lastUpdated: true,
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/voyevoda-atelier' },
			],
			customCss: ['./src/styles/site.css'],
			components: {
				Footer: './src/components/Footer.astro',
			},
			plugins: [
				starlightBlog({
					title: 'Blog',
					authors: {
						voyevoda: {
							name: 'Voyevoda',
							url: 'https://github.com/voyevoda-atelier',
						},
					},
				}),
			],
			sidebar: [
				{
					label: 'Projects',
					items: [
						{ label: 'All projects', slug: 'projects' },
						{
							label: 'Fate/stay night & Fate/hollow ataraxia',
							collapsed: false,
							items: [{ autogenerate: { directory: 'projects/fate-stay-night-hollow-ataraxia' } }],
						},
						{
							label: 'WHITE ALBUM 2',
							collapsed: true,
							items: [{ autogenerate: { directory: 'projects/white-album-2' } }],
						},
						{
							label: 'Dohna Dohna',
							collapsed: true,
							items: [{ autogenerate: { directory: 'projects/dohna-dohna' } }],
						},
						{
							label: 'PRIME GIRL',
							collapsed: true,
							items: [{ autogenerate: { directory: 'projects/prime-girl' } }],
						},
					],
				},
				{ label: 'About', slug: 'about' },
			],
		}),
	],
});
