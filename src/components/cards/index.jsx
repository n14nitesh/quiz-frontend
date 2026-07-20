import { Link } from "react-router-dom";
import styles from "./cards.module.css";
export default function Cards({title,discription, button, imgUrl,id}) { 

    const cardData =[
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
    ]

    return(
        <div className={styles.cards}>
            <h1>Cards</h1>
            <ul>
                {/* <li>
                    <div className={styles.left}>
                    <img src="/img/cards-quiz.svg" alt="Card Image" width="200px" height="200px" />
                    </div>
                    <div className={styles.right}>
                        <h2>Create a Quiz</h2>
                        <h4>Play for free with 300 participants</h4>
                        <button className={styles.btn}>Start Quiz</button>  
                    </div>
                </li> */}

                    {cardData.map((item) => (
                    <li key={item.id}>
                    <div className={styles.left}>
                    <img src={item.imgUrl} alt={item.title} width="200px" height="200px" />
                    </div>
                    <div className={styles.right}>
                        <h2>{item.title}</h2>
                        <h4>{item.discription}</h4>
                        <button className={styles.btn}>{item.button}</button>  
                    </div>
                </li>
                ))}


            </ul>
        
            


        </div>
    )
}