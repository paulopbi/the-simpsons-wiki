import { RiErrorWarningLine } from "@remixicon/react"
import { Alert, AlertDescription, AlertTitle } from "./ui/alert"

type ErrorContainerProps = {
	error: string | null
}

const ErrorContainer = ({ error }: ErrorContainerProps) => {
	return (
		<>
			{error && (
				<div className="min-h-dvh grid place-items-center">
					<Alert
						variant="destructive"
						className="max-w-md bg-red-50 border-red-200"
					>
						<RiErrorWarningLine />
						<AlertTitle>Something went wrong</AlertTitle>
						<AlertDescription>{error}</AlertDescription>
					</Alert>
				</div>
			)}
		</>
	)
}

export default ErrorContainer
