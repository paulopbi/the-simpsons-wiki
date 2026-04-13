import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { RiCloseLine, RiRefreshLine } from "@remixicon/react"

type FormContainerProps = {
	handleSubmit: (formData: FormData) => void
	setName: (value: string) => void
	setPage: (value: number) => void
	page: number
	searchedValue: string
}

const FormContainer = ({
	handleSubmit,
	setName,
	setPage,
	page,
	searchedValue,
}: FormContainerProps) => {
	return (
		<form
			className="flex items-center justify-center gap-4 mt-10"
			action={handleSubmit}
		>
			<Input
				placeholder="Search for a character"
				name="name"
				maxLength={40}
				value={searchedValue}
				onChange={(e) => setName(e.target.value)}
			/>

			<div className="flex items-center gap-2 justify-end">
				<Button
					className="cursor-pointer hover:scale-105 transition-transform"
					type="button"
					disabled={!searchedValue}
					onClick={() => setName("")}
				>
					Clear <RiCloseLine />
				</Button>
				<Button
					className="cursor-pointer hover:scale-105 transition-transform"
					type="reset"
					disabled={page === 1}
					onClick={() => setPage(1)}
				>
					Reset <RiRefreshLine />
				</Button>
			</div>
		</form>
	)
}

export default FormContainer
