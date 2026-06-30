import {cache} from 'react';
import { AppContent } from '@/components/content';
import { getPageBySlug } from '@/lib/wordpress';

export const getCachedPage = cache(async (slug: string, lang?: string) => {
	const langParam = lang ? lang : ''
  	return await getPageBySlug(slug, langParam)
})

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
}

export async function generateMetadata() {
  	

	try {
		const post = await getCachedPage('homepage', '')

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

export default async function Home() {
	let page: PageData | null = null
	let hasContent = true

	try {
		page = await getCachedPage('homepage', '');
		if (!page || !page.content?.rendered) {
			hasContent = false
		}
	} catch (error) {
		console.log('error ', error);
		hasContent = false
	}

	return (
		<>
			
			<main>
				
				{page ? (

					hasContent ? (					
						<AppContent content={page.content.rendered} blocks={page.blocks}/>
					) : (
						<>Not Found {page.content.rendered}</>
					)
				) : (
					<>Not Found</>
				)}
			</main>
			
		</>
	);
}
