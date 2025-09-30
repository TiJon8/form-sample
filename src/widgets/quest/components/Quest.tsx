'use client';

import { FormControl, FormField, FormItem, RadioGroup, RadioGroupItem, Form, Table, TableBody, TableHeader, TableRow, TableHead, TableCell, Button, Card, CardHeader, CardTitle, CardContent, Input, CardDescription, FormMessage, FormDescription } from "@/shared/components/ui";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { questionnaireSchema, TQuestionnaireForm } from "../model/questions.schema";
import { PropsWithChildren } from "react";
import { useWatcher } from "../hooks";
import { QuestionnareForm, QuesttionareHeader } from "./ui";

interface IComp {
	questions: Array<string>
}

export function Quest({ questions, ...props }: PropsWithChildren<IComp>) {
	const methods = useForm<TQuestionnaireForm>({
		resolver: zodResolver(questionnaireSchema),
		defaultValues: {
			...Array.from({ length: 25 }).reduce((acc: Record<string, string>, _, i) => {
				acc[`q${i + 1}`] = ''
				return acc
			}, {}),
		}
	})

	const { currentYesCount, currentScore } = useWatcher(methods.watch)

	const handleCLick = (e: any, onChange: any, value: string) => {
		// console.log(e)
		if (e.target.dataset.type === 'yes') {
			// console.log(e)
			onChange(value)
		}
		if (e.target.dataset.type === 'no') {
			onChange(value)
		}
	}

	// console.log(methods.formState)

	return (
		<div className="min-h-screen bg-gray-50 py-8">
			<div className="mx-auto px-4">
				<Card className="max-w-[1000px] mx-auto">
					<QuesttionareHeader />

					<CardContent className="w-full">
						<QuestionnareForm
							methods={methods}
							currentYesCount={currentYesCount}
							currentScore={currentScore}
							questions={questions}
							renderErrors={() => (
								<Card className="border-red-200 bg-red-50">
									<CardContent className="">
										<p className="text-red-600 text-sm">
											Пожалуйста, ответьте на все вопросы
										</p>
									</CardContent>
								</Card>
							)}
						>
							<TableBody>
								{questions.map((q, index) => (
									<TableRow key={index} className="flex w-full">
										<div className="flex w-full justify-between">
											<TableCell className="min-w-[70%] whitespace-normal">
												<span className="inline-block text-base w-full">
													{index + 1}. {q}
												</span>
											</TableCell>
											<TableCell className="w-full flex">

												<FormField
													control={methods.control}
													name={`q${index + 1}` as keyof TQuestionnaireForm as string}
													render={({ field }) => (

														<FormItem className="flex gap-2 w-full">
															<FormControl>
																<RadioGroup value={field.value} onValueChange={field.onChange} className="flex gap-2 w-full">
																	{/* {<div>{field.value}</div>} */}
																	<FormItem data-type='yes' className="flex-1 flex justify-center items-center" onClick={(e) => handleCLick(e, field.onChange, 'yes')} >
																		<FormControl>
																			<RadioGroupItem value="yes" className="w-5 h-5" />
																		</FormControl>
																	</FormItem>
																	<FormItem data-type='no' className="flex-1 flex justify-center items-center" onClick={(e) => handleCLick(e, field.onChange, 'no')}>
																		<FormControl>
																			<RadioGroupItem value="no" className="w-5 h-5" />
																		</FormControl>
																	</FormItem>
																	{/* <FormDescription>Chose</FormDescription> */}
																	{/* <FormMessage /> */}
																</RadioGroup>

															</FormControl>
														</FormItem>
													)}
												/>

											</TableCell>
										</div>
									</TableRow>
								))}
							</TableBody>
						</QuestionnareForm>
					</CardContent>
				</Card>
			</div>
		</div >
	)
}