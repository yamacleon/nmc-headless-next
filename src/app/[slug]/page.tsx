import {cache} from 'react';
import { AppContent } from '@/components/content';
import { getPageBySlug } from '@/lib/wordpress';

export const getCachedPage = cache(async (slug: string, lang?: string) => {
	const langParam = lang ? lang : ''
  	return await getPageBySlug(slug, langParam)
})

type PageSlug = {
	params: Promise<{ slug: string }>;
};

type PageData = {
	content: {
		rendered: string
	}
	title: {
		rendered: string
	}
	slug?: string
	date?: string
	feature_image_url?: string
	feature_image_large?: string
	feature_image_caption?: string
	author_details?: string
	blocks?: PageBlocks
	content_only?: boolean
}

export async function generateMetadata({ params }: PageSlug) {
  	const { slug } = await params

	try {
		const post = await getCachedPage(slug, '')

		if (!post) {
			return {
				title: 'Post Not Found',
			}
		}

		return {
			title: post.title.rendered,
			description: post.excerpt.rendered ? post.excerpt.rendered : post.content.rendered.slice(0, 160),
			openGraph: {
				title: post.title.rendered,
				description: post.excerpt.rendered ? post.excerpt.rendered : post.content.rendered.slice(0, 160)
			},
		}
	} catch (error) {
		return {
			title: 'Post Not Found',
			error: error
		}
	}
}

export default async function Home({ params }: PageSlug) {
	const { slug } = await params
	let page: PageData | null = null
	let hasContent = true

	try {
		page = await getCachedPage(slug, '');
		if (!page || !page.content?.rendered) {
			hasContent = false
		}
	} catch (error) {
		console.log('error ', error);
		hasContent = false
	}

	return (
		<main>				
			{page ? (

				hasContent ? (					
					<AppContent content={page.content.rendered} blocks={page.blocks} content_only={page.content_only}/>
				) : (
					<>Not Found {page.content.rendered}</>
				)
			) : (
				<>Not Found</>
			)}
		</main>
	);
}
