// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightBlog from 'starlight-blog';

export default defineConfig({
	site: 'https://voyevoda-atelier.github.io',
	// One article per game: the former posts lead to the one that replaces them.
	redirects: {
		'/blog/fate-on-a-phone': '/blog/fate-stay-night/',
		'/blog/why-fate-stay-night-came-first': '/blog/fate-stay-night/',
		'/blog/the-game-that-froze-on-quit': '/blog/fate-stay-night/',
		'/blog/fixing-a-game-without-touching-its-files': '/blog/fate-stay-night/',
		'/blog/white-album-2-in-english-on-a-phone': '/blog/white-album-2/',
		'/blog/dohna-dohna-on-a-phone': '/blog/dohna-dohna/',
		'/blog/prime-girl-rebuilding-an-engine': '/blog/prime-girl/',
		'/blog/prime-girl-in-english': '/blog/prime-girl/',
		'/blog/how-the-translations-are-made': '/how-the-translations-are-made/',
	},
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
					title: 'Articles',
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
							items: [
								{ label: 'The story', link: '/blog/fate-stay-night/' },
								{ autogenerate: { directory: 'projects/fate-stay-night-hollow-ataraxia' } },
							],
						},
						{
							label: 'WHITE ALBUM 2',
							collapsed: true,
							items: [
								{ label: 'The story', link: '/blog/white-album-2/' },
								{ autogenerate: { directory: 'projects/white-album-2' } },
							],
						},
						{
							label: 'Dohna Dohna',
							collapsed: true,
							items: [
								{ label: 'The story', link: '/blog/dohna-dohna/' },
								{ autogenerate: { directory: 'projects/dohna-dohna' } },
							],
						},
						{
							label: 'ghostpia',
							collapsed: true,
							items: [
								{ label: 'The story', link: '/blog/ghostpia/' },
								{ autogenerate: { directory: 'projects/ghostpia' } },
							],
						},
						{
							label: 'Stella of The End',
							collapsed: true,
							items: [
								{ label: 'The story', link: '/blog/stella-of-the-end/' },
								{ autogenerate: { directory: 'projects/stella-of-the-end' } },
							],
						},
						{
							label: 'The House in Fata Morgana',
							collapsed: true,
							items: [
								{ label: 'The story', link: '/blog/the-house-in-fata-morgana/' },
								{ autogenerate: { directory: 'projects/the-house-in-fata-morgana' } },
							],
						},
						{
							label: 'Serial Experiments Lain',
							collapsed: true,
							items: [
								{ label: 'The story', link: '/blog/serial-experiments-lain/' },
								{ autogenerate: { directory: 'projects/serial-experiments-lain' } },
							],
						},
						{
							label: 'Marco & The Galaxy Dragon',
							collapsed: true,
							items: [
								{ label: 'The story', link: '/blog/marco-and-the-galaxy-dragon/' },
								{ autogenerate: { directory: 'projects/marco-and-the-galaxy-dragon' } },
							],
						},
						{
							label: 'YOU and ME and HER',
							collapsed: true,
							items: [
								{ label: 'The story', link: '/blog/you-and-me-and-her/' },
								{ autogenerate: { directory: 'projects/you-and-me-and-her' } },
							],
						},
						{
							label: 'PRIME GIRL',
							collapsed: true,
							items: [
								{ label: 'The story', link: '/blog/prime-girl/' },
								{ autogenerate: { directory: 'projects/prime-girl' } },
							],
						},
					],
				},
				{ label: 'How the translations are made', slug: 'how-the-translations-are-made' },
				{ label: 'About', slug: 'about' },
			],
		}),
	],
});
