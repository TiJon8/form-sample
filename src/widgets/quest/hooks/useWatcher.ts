import { UseFormWatch } from "react-hook-form";
import { calculateScore } from "../lib";

export function useWatcher(hook: UseFormWatch<any>) {
	const formState = hook()

	console.log(formState)
	const currentYesCount = Object.values(formState).filter(v => v === 'yes').length
	const currentScore = calculateScore(currentYesCount)

	return { currentYesCount, currentScore }
}