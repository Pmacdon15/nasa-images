'use client'

import { useState } from 'react'
import { useQueryParam } from '@/hooks/hooks'

export default function SearchInput() {
	const [value, setValue] = useQueryParam('search', 'nebula')
	const [input, setInput] = useState(value || '')

	return (
		<form
			className="group relative mx-auto max-w-xl"
			onSubmit={(e) => {
				e.preventDefault()
				// A new search starts from the first page of results
				setValue(input.trim(), ['page'])
			}}
		>
			<input
				className="search-input w-full rounded-2xl px-6 py-4 text-lg text-white placeholder-slate-400 shadow-2xl transition-all duration-300"
				name="search"
				onChange={(e) => setInput(e.target.value)}
				placeholder="Search the cosmos (e.g. Mars, Apollo, Galaxy)..."
				type="text"
				value={input}
			/>
			<button
				className="absolute top-2 right-3 bottom-2 rounded-xl bg-accent px-8 font-bold text-slate-900 shadow-lg transition-all duration-300 hover:bg-white hover:text-slate-900 active:scale-95"
				type="submit"
			>
				Search
			</button>
		</form>
	)
}
