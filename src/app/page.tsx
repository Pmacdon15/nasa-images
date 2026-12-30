import { Suspense } from 'react'
import CollectionsDisplayImages from '@/components/collections/collections-display-images'
import CollectionsDisplayVideos from '@/components/collections/collections-display-videos'
import CollectionsHeader from '@/components/collections/collections-header'
import CollectionsParent from '@/components/collections/collections-parent'
import { fetchImages } from '@/Dal/fetch-types-of-images'
import { fetchVideos } from '@/Dal/fetch-videos'

const DEFAULT_SEARCH = 'nebula'
const MAX_SEARCH_LENGTH = 200
// The NASA Images API only serves the first 10,000 results (100 pages).
const MAX_PAGE = 100

type SearchParams = Record<string, string | string[] | undefined>

function parseSearch(params: SearchParams): string {
	const raw = Array.isArray(params.search) ? params.search[0] : params.search
	const search = raw?.trim().slice(0, MAX_SEARCH_LENGTH)
	return search || DEFAULT_SEARCH
}

function parsePage(params: SearchParams): number {
	const raw = Array.isArray(params.page) ? params.page[0] : params.page
	const page = Math.floor(Number(raw))
	return Number.isFinite(page) && page >= 1 ? page : 1
}

export default function NasaImagesPage(props: PageProps<'/'>) {
	const paramsPromise = props.searchParams.then((params) => ({
		page: parsePage(params),
		search: parseSearch(params),
	}))

	const collectionsVideosPromise = paramsPromise.then(({ search, page }) =>
		page > MAX_PAGE ? [] : fetchVideos(search, page),
	)

	const collectionsImagesPromise = paramsPromise.then(({ search, page }) =>
		page > MAX_PAGE ? [] : fetchImages(search, page),
	)

	return (
		<main className="mx-auto min-h-screen max-w-7xl p-8">
			<CollectionsHeader />

			<Suspense>
				<CollectionsParent
					child1={
						<CollectionsDisplayImages
							collectionsPromise={collectionsImagesPromise}
						/>
					}
					child2={
						<CollectionsDisplayVideos
							collectionsPromise={collectionsVideosPromise}
						/>
					}
				/>
			</Suspense>
		</main>
	)
}
