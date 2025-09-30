import { Toaster } from "@/shared/components/ui";
import { getQuestions } from "@/widgets/quest/api/data.hooks";
import { Quest } from "@/widgets/quest/components/Quest";


export default async function BestPracticePage() {
	const questions = await getQuestions()
	return (
		<>
			<Quest questions={questions} />
			<Toaster position="top-center" />
		</>
	)
}