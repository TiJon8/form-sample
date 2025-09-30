import { api, fetch } from "@/entities/extractor/fetch";
import { TQuestionnaireForm } from "../model/questions.schema";

export async function getQuestions(url?: string, params?: any) {
	const { questions } = api.fetch('/', 'GET')
	return questions
}

export async function sendData(data: TQuestionnaireForm) {
	const res = await api.post('', data)
	return res
}