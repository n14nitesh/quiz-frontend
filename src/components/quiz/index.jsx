import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import CategoriesSection from "../categorySection/categorySection";
import Subcatogary from "../subcategory";
import { getSubcategories } from "../../services/api";
import RecentPublished from "../recentPublished";

export default function Quiz() {
    const popularQuixData=[
    {
            id: "",
            imgUrl: "/img/quizimg.webp",
            title: "Quiz Name",
            ratings: "Ratings",
            createdBy: "created by",
        },
         {
            id: "",
            imgUrl: "/img/quizimg.webp",
            title: "Quiz Name",
            ratings: "Ratings",
            createdBy: "created by",
        },
         {
            id: "",
            imgUrl: "/img/quizimg.webp",
            title: "Quiz Name",
            ratings: "Ratings",
            createdBy: "created by",
        },
]
  const { categoryId } = useParams();
  const [subcategories, setSubcategories] = useState([]);

  useEffect(() => {
    const fetchSubcategories = async () => {
      try {
        const data = await getSubcategories(categoryId);

        console.log("categoryId:", categoryId);
        console.log("subcategories:", data);

        setSubcategories(data);
      } catch (error) {
        console.error(error);
      }
    };

    if (categoryId) {
      fetchSubcategories();
    }
  }, [categoryId]);

  


  return (
    <div className="Container">
      <h1>Quiz</h1>

      <CategoriesSection />

      <Subcatogary
        subcategoryData={subcategories} />

    <RecentPublished quizHeading="Quizzes" recentPublishedData={popularQuixData} />
      
    </div>
  );
}