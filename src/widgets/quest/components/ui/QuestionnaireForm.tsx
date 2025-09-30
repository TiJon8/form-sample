import { Form, Table, TableHeader, TableRow, TableHead, Button } from "@/shared/components/ui";
import { PropsWithChildren, ReactElement } from "react";
import { UseFormReturn } from "react-hook-form";
import { getInterpretation, TReturnInterpretation } from "../../lib";
import { toast } from "sonner";
import { sendData } from "../../api/data.hooks";
import { QuestionnaireStats } from "./QuestionnaireStats";

interface IComp {
	methods: UseFormReturn
	currentYesCount: number
	currentScore: number
	questions: Array<string>
	renderErrors?: () => ReactElement
}

export function QuestionnareForm({ methods, currentYesCount, currentScore, questions, renderErrors, ...props }: PropsWithChildren<IComp>) {

	const handleSubmit = async (data: any) => {
		const np = new Promise<{ result: TReturnInterpretation }>((res) => {
			setTimeout(() => {
				res({ result: getInterpretation(currentYesCount) })
			}, 3000)
		})
		toast.promise(np, {
			loading: 'Считаем...',
			success: (data: { result: TReturnInterpretation }) => data.result
		})
		console.log(data)
		console.log(await sendData(data))
	}

	return (
		<Form {...methods}>
			<form onSubmit={methods.handleSubmit(handleSubmit)} className="flex flex-col gap-4">
				<Table>
					<TableHeader className="">
						<TableRow className="flex items-center">
							<TableHead className="w-[70%] text-center flex justify-center items-center">Вопросы</TableHead>
							<TableHead className="w-[15%] flex justify-center items-center">ДА</TableHead>
							<TableHead className="w-[15%] flex justify-center items-center">НЕТ</TableHead>
						</TableRow>
					</TableHeader>

					{props.children}
				</Table>

				<QuestionnaireStats currentScore={currentScore} currentYesCount={currentYesCount} />


				<div className="flex gap-4 justify-center">
					<Button type="submit" disabled={methods.formState.isLoading}>
						Подсчитать баллы
					</Button>
					<Button type="button" variant="outline" onClick={() => methods.reset()}>
						Сбросить
					</Button>
				</div>

				{renderErrors && Object.keys(methods.formState.errors).length > 0 && (
					renderErrors()
				)}

			</form>
		</Form >
	)
}