import { CardDescription, CardHeader, CardTitle } from "@/shared/components/ui";

export function QuesttionareHeader() {
	return (
		<CardHeader className="w-full">
			<CardTitle className="text-2xl font-bold text-center text-gray-900">
				Анкета по самооценке здоровья
			</CardTitle>
			<CardDescription className="text-center">
				Ответьте на все вопросы для получения точной оценки вашего здоровья
			</CardDescription>
		</CardHeader>
	)
}