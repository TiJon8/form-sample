import z from "zod";

function calculateFields() {
	const res = Array.from({ length: 25 })

	return res.reduce((acc: any, _, i) => {
		acc[`q${i + 1}`] = z.literal(['yes', 'no'], { error: 'Заполните поле' })
		return acc
	}, {})
}
// console.log('model')
// console.log(calculateFields())
const generateFields = Array.from({ length: 25 }).reduce((acc: any, _, i) => {
	acc[`q${i + 1}`] = z.literal(['yes', 'no'], { error: 'Заполните поле' })
	return acc
}, {})

export const questionnaireSchema = z.object({ ...generateFields });

export type TQuestionnaireForm = z.infer<typeof questionnaireSchema>;

/* 
q2: z.string('').optional(),
	q3: z.string('').optional(),
	q4: z.string('').optional(),
	q5: z.string('').optional(),
	q6: z.string('').optional(),
	q7: z.string('').optional(),
	q8: z.string('').optional(),
	q9: z.string('').optional(),
	q10: z.string('').optional(),
	q11: z.string('').optional(),
	q12: z.string('').optional(),
	q13: z.string('').optional(),
	q14: z.string('').optional(),
	q15: z.string('').optional(),
	q16: z.string('').optional(),
	q17: z.string('').optional(),
	q18: z.string('').optional(),
	q19: z.string('').optional(),
	q20: z.string('').optional(),
	q21: z.string('').optional(),
	q22: z.string('').optional(),
	q23: z.string('').optional(),
	q24: z.string('').optional(),
	q25: z.string('').optional(),

*/