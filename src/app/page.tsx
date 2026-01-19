import QuizRunner from "@/components/QuizRunner";
import { getRandomQuestions } from "@/app/actions/questions";

export const dynamic = "force-dynamic";

export default async function Home() {
  const questions = await getRandomQuestions(20);

  return <QuizRunner initialQuestions={questions} />;
}
