import Category2 from "../components/category2";
import RecentPublished from "../components/recentPublished";
import Quiz from "../components/quiz";

export default function QuizPage() {
  return (
    <div className="container">
      <h1></h1>
      {/* <Category2 cls="green" heading2="quiz category" />
      <RecentPublished quizHeading="Trending Quiz"  />
      <RecentPublished quizHeading="New Quiz" /> */}
      <Quiz />
    </div>
  );
}