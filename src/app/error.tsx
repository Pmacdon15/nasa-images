'use client'

export default function ErrorPage({
	reset,
}: {
	error: Error & { digest?: string }
	reset: () => void
}) {
	return (
		<main className="mx-auto min-h-screen max-w-7xl p-8">
			<div className="space-y-6 py-32 text-center">
				<p className="font-bold text-3xl text-slate-300">
					Houston, we have a problem
				</p>
				<p className="mx-auto max-w-md text-slate-500">
					The NASA media library could not be reached right now.
					Please try again in a moment.
				</p>
				<button
					className="rounded-md bg-accent p-3 font-bold text-slate-900 shadow-lg transition-all duration-300 hover:bg-white hover:text-slate-900 active:scale-95"
					onClick={() => reset()}
					type="button"
				>
					Try again
				</button>
			</div>
		</main>
	)
}
