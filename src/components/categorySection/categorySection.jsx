import { useEffect, useState } from "react";
import Category from "../category";
import { getAllCategories } from "../../services/api";

export default function CategoriesSection({
  heading = "Select a Category",
}) {
  const [categoryData, setCategoryData] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const categories = await getAllCategories();

        const formattedCategories = categories.map((category) => ({
          id: category.id,
          title: category.name,
          iconUrl: `/img/${category.iconName}.svg`,
          path: `/quiz/${category.id}`,
        }));

        setCategoryData(formattedCategories);
      } catch (error) {
        console.error(error);
      }
    };

    fetchCategories();
  }, []);

  return (
    <Category
      heading=""
      catData={categoryData}
    />
  );
}