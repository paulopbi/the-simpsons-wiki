import type { CharactersType } from "@/type/CharactersType"

type FilterInfoProps = {
	searchedValue: string
	data: CharactersType[]
}

const FilterInfo = ({ searchedValue, data }: FilterInfoProps) => {
	const characterAmount = data?.length
	return (
		<>
			{searchedValue && (
				<div className="flex items-center justify-between my-2">
					<p className="text-muted-foreground text-sm">
						You searched for{" "}
						<span className="font-medium">"{searchedValue}"</span>
					</p>
					<p className="font-medium text-muted-foreground text-sm text-right">
						Found {characterAmount} characters
					</p>
				</div>
			)}
		</>
	)
}

export default FilterInfo
