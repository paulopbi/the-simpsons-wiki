import CardContainer from "@/components/card-container"
import ErrorContainer from "@/components/error-container"
import FilterInfo from "@/components/filter-info"
import FormContainer from "@/components/form-container"
import Loading from "@/components/loading"
import NextPrevContainer from "@/components/next-prev-container"
import { useFetch } from "@/hooks/useFetch"
import type { PromiseType } from "@/type/PromiseType"
import { useState } from "react"

function App() {
	const [inputName, setInputName] = useState("")
	const [page, setPage] = useState(1)

	const { data, isLoading, error } = useFetch<PromiseType>(
		`https://thesimpsonsapi.com/api/characters?page=${page}`,
	)

	const filteredCharacter = data?.results.filter((char) => {
		const normalizedName = inputName.trim().toLocaleLowerCase()
		const normalizedCharacterName = char.name.trim().toLocaleLowerCase()
		return normalizedCharacterName.includes(normalizedName)
	})

	const shouldShowNextPrevButtons =
		filteredCharacter && filteredCharacter.length > 0

	const handleSubmit = (formData: FormData) => {
		const name = formData.get("name")
		setInputName(name?.toString() || "")
	}

	if (isLoading) {
		return <Loading />
	}

	return (
		<main className="max-w-[900px] mx-auto px-4">
			{/* form with filters */}
			<FormContainer
				handleSubmit={handleSubmit}
				setName={setInputName}
				setPage={setPage}
				page={page}
				searchedValue={inputName}
			/>
			{/* filter info */}
			<FilterInfo searchedValue={inputName} data={filteredCharacter} />
			{/* cards */}
			<CardContainer data={filteredCharacter} />
			{/* next and previous buttons */}
			<NextPrevContainer
				setPage={setPage}
				showButtons={shouldShowNextPrevButtons}
				leftButtonDisabled={page === 1}
				rightButtonDisabled={!data?.next}
			/>
			{/* error */}
			<ErrorContainer error={error} />
		</main>
	)
}

export default App
