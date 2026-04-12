import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { RiSearchLine } from "@remixicon/react"

type FormContainerProps = {
	handleSubmit: (formData: FormData) => void
	setName: (value: string) => void
}

const FormContainer = ({ handleSubmit, setName }: FormContainerProps) => {
	return (
		<form
			className="flex items-center justify-center gap-4 mt-10"
			action={handleSubmit}
		>
			<Input
				placeholder="Search for a character"
				name="name"
				onChange={(e) => setName(e.target.value)}
				maxLength={40}
			/>
			<Button className="cursor-pointer" type="submit">
				Search <RiSearchLine />
			</Button>
		</form>
	)
}

export default FormContainer
