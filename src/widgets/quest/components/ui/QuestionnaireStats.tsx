import { Card, CardContent, CardHeader, CardTitle } from "@/shared/components/ui";

interface IComp {
	currentYesCount: number
	currentScore: number
}

export function QuestionnaireStats({currentScore, currentYesCount}: IComp) {
	return (
		<Card className="flex flex-col gap-2">
			<CardHeader>
				<CardTitle className="text-lg">Предварительный результат</CardTitle>
			</CardHeader>
			<CardContent className="flex flex-col gap-4">
				<div className="grid grid-cols-2 gap-4 text-sm">
					<div>
						<span className="font-medium">Ответов «Да»:</span> {currentYesCount}
					</div>
					<div>
						<span className="font-medium">Баллы:</span> {currentScore}
					</div>
				</div>

				<div className="text-sm space-y-2">
					<p className="font-medium">Шкала оценки:</p>
					<div className="grid grid-cols-1 md:grid-cols-2 gap-1 text-xs">
						<p>0-5 ответов «Да» → <strong>4 балла</strong></p>
						<p>6-10 ответов «Да» → <strong>5 баллов</strong></p>
						<p>11-15 ответов «Да» → <strong>8 баллов</strong></p>
						<p>16-20 ответов «Да» → <strong>12 баллов</strong></p>
						<p>21-25 ответов «Да» → <strong>16 баллов</strong></p>
					</div>
				</div>
			</CardContent>
		</Card>
	)
}