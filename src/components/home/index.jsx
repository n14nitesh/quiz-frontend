import Category from "../category";
// import Nitesh from "../category/nitesh";
// import Category2 from "../category2";
import Cards from "../cards";
import RecentPublished from "../recentPublished";
import { Fragment } from "react/jsx-runtime";
import  PlayerVote  from "../playerVote";
import PopularQuizes from "../popularQuizes";
import { useEffect, useState } from "react";
import { getAllCategories } from "../../services/api"; // adjust path if needed

export default function Home({ 
    heading = "Select a Category",
    title = "Nitesh Kumar",
    imgUrl = "/img/start.svg",
    path = "/",
    heading2="fafa"
}) {
//     const categoryData = [
//   {
//     title: "Nitesh Kumar",
//     path: "/quiz",
//     iconUrl: "/img/start.svg",
//     id:"1",
//   },
//     {
//     title: "Art & Literature",
//     path: "/quiz",
//     iconUrl: "/img/art-and-literature.svg",
//     id:"2",
//   },
//   {
//     title: "Entertainment",
//     path: "/",
//     iconUrl: "/img/entertainment.svg",
//     id:"3",
//   },
//   {
//     title: "Start",
//     path: "/",
//     iconUrl: "/img/start.svg",
//     id:"4",
//   },
//   {
//     title: "Start",
//     path: "/",
//     iconUrl: "/img/start.svg",
//     id:"5",
//   },
//   {
//     title: "Start",
//     path: "/",
//     iconUrl: "/img/start.svg",
//     id:"5",
//   },
//   {
//     title: "Start",
//     path: "/",
//     iconUrl: "/img/start.svg",
//     id:"7",
//   },
//   {
//     title: "Start",
//     path: "/",
//     iconUrl: "/img/start.svg",
//     id:"8",
//   },
//   {
//     title: "Start",
//     path: "/",
//     iconUrl: "/img/start.svg",
//     id:"9",
//   },

// ];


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



 const catJsData = [
  {
    title: "Mithilesh Kumar",
    path: "/",
    iconUrl: "/img/start.svg",
    id:"1",
  },
 ];

const categoryData2 = [
    {
        title: "Nitesh Kumar",
        path: "/",
        iconUrl: "/img/start.svg",
        id: "10",
        heading2:"Science Quizzes",
        cls:"blue"
    },
    {
        title: "Nitesh Kumar",
        path: "/",
        iconUrl: "/img/start.svg",
        id: "10",
        cls:"pink"
    },
    {
        title: "Nitesh Kumar",
        path: "/",
        iconUrl: "/img/start.svg",
        id: "10",
        cls:"green"
    },
    {
        title: "Nitesh Kumar",
        path: "/",
        iconUrl: "/img/start.svg",
        id: "10"
    },
    {
        title: "Nitesh Kumar",
        path: "/",
        iconUrl: "/img/start.svg",
        id: "10",
        heading2:"Science Quizzes"
    },
];

const cardsData = [
    {
        title: "General Knowledge Quiz",
        discription: "Play for free with 300 participants",
        imgUrl: "/img/cards-quiz.svg",
        button: "Start Quiz",
        id: "11",
    },

    {
        title: "AI",
        discription: "Generate a quiz from any subect or pdf",
        imgUrl: "/img/cards-quiz2.svg",
        button: "Create Quiz",
        id: "12",

    }
];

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


    return(

        <div className="container">
            {/* <Category catData={catJsData} heading={heading} /> */}
            <Category catData={categoryData} heading={heading} />

            {/* <Nitesh name="Mithilesh Kumar" age={40} education="Bachelor's Degree in Computer Science" /> */}
            
            {/* {categoryData2.map((catItem) => (
                <Category2 cls={catItem.cls} heading2={catItem.heading2} key={catItem.id} title={catItem.title} imgUrl={catItem.iconUrl} path={catItem.path} />
            ))} */}

           
                {/* <Category2 cls="11" heading2="22" key="1" title="33" imgUrl="/img/start.svg" path="/"/> */}
         

            <Cards />
            <RecentPublished quizHeading="Trending Quiz"  />
            <RecentPublished quizHeading="Popular Quiz" recentPublishedData={popularQuixData} />
            <RecentPublished quizHeading="Hot Quiz" recentPublishedData={popularQuixData} />

            <RecentPublished quizHeading="New Quiz" recentPublishedData={popularQuixData} />

            {/* <PopularQuizes /> */}
            <PlayerVote />
        </div>



    )
}