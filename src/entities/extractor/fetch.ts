import { questions } from "@/shared/data"

export async function fetch() {
	// логика запроса на сервер или в интренет, откуда извлекать ресурс
	// fetch('https://example.com', {})
	const data = { questions }
	return data
}

export class Extractor {
	constructor(baseUrl: string, params?: any) { }

	private async request(path: string, method: string, params?: any) {
		// логика отправки request
		return true
	}

	public fetch(path: string, method: string, params?: any) {
		// подготовка и создание параметров для request
		// headers / params
		// this.request()
		const data = { questions }
		return data
	}

	public post(endpoint: string, body: any, params?: any) {
		return this.request(endpoint, 'POST', {
			...params,
			...(!!body && { body: JSON.stringify(body) })
		})
	}

	// логика для get / patch / delete методов

}

export const api = new Extractor('')