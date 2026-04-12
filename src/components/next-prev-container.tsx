import { RiArrowLeftLine, RiArrowRightLine } from "@remixicon/react"
import type { SetStateAction } from "react"
import { Button } from "./ui/button"

type NextPrevContainerProps = {
	showButtons: boolean
	leftButtonDisabled: boolean
	rightButtonDisabled: boolean
	setPage: (value: SetStateAction<number>) => void
}

const NextPrevContainer = ({
	leftButtonDisabled,
	rightButtonDisabled,
	setPage,
	showButtons,
}: NextPrevContainerProps) => {
	return (
		<>
			{showButtons && (
				<div className="flex items-center justify-between gap-6 my-10">
					<Button
						size="lg"
						className="cursor-pointer"
						disabled={leftButtonDisabled}
						onClick={() => setPage((prev) => prev - 1)}
					>
						<RiArrowLeftLine />
						Prev
					</Button>

					<Button
						size="lg"
						className="cursor-pointer"
						disabled={rightButtonDisabled}
						onClick={() => setPage((prev) => prev + 1)}
					>
						Next
						<RiArrowRightLine />
					</Button>
				</div>
			)}
		</>
	)
}

export default NextPrevContainer
