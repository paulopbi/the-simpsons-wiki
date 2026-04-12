import { useEffect, useState } from "react"

export const useFetch = <T>(url: string) => {
	const [data, setData] = useState<T | null>(null)
	const [isLoading, setIsLoading] = useState(true)
	const [error, setError] = useState<null | string>(null)

	const controller = new AbortController()

	// biome-ignore lint/correctness/useExhaustiveDependencies: don't need to add the abort controller
	useEffect(() => {
		const fetchData = async () => {
			setError(null)
			try {
				const response = await fetch(url, {
					signal: controller.signal,
				})

				if (!response.ok) throw new Error("Failed to fetch data")

				const data = (await response.json()) as T
				setData(data)
				setError(null)
			} catch (error) {
				if (error instanceof Error) {
					setError(error.message)
					return
				}

				setError("Internal server error")
				console.error(error)
			} finally {
				setIsLoading(false)
			}
		}

		fetchData()
	}, [url])

	return { data, isLoading, error }
}
