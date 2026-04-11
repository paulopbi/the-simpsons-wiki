import type { CharactersType } from "@/type/CharactersType"

export type PromiseType = {
	count: number
	next: string
	prev: string
	pages: number
	results: CharactersType[]
}
