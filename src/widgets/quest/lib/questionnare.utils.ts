export const calculateScore = (len: number) => {
	if (len <= 5) return 4;
	if (len <= 10) return 5;
	if (len <= 15) return 8;
	if (len <= 20) return 12;
	return 16;
};

export const getInterpretation = (score: number) => {
	if (score <= 4) return "Низкий уровень неблагоприятных симптомов. Ваше здоровье в хорошем состоянии.";
	if (score <= 5) return "Умеренный уровень неблагоприятных симптомов. Рекомендуется обратить внимание на свое здоровье.";
	if (score <= 8) return "Повышенный уровень неблагоприятных симптомов. Желательно проконсультироваться с врачом.";
	if (score <= 12) return "Высокий уровень неблагоприятных симптомов. Рекомендуется медицинское обследование.";
	return "Очень высокий уровень неблагоприятных симптомов. Необходима консультация врача.";
};

export type TReturnInterpretation = ReturnType<typeof getInterpretation>