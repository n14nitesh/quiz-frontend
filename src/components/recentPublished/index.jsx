import {Link} from "react-router-dom";
import styles from "./recentPublished.module.css";
export default function RecentPublished( {quizHeading="Quix Heading", recentPublishedData = [
        {
            id: "",
            imgUrl: "/img/quizimg.webp",
            title: "Quiz Name",
            ratings: 3.2,
            createdBy: "created by",
        },
        {
            id: "",
            imgUrl: "/img/quizimg.webp",
            title: "Quiz Name",
            ratings: "4.0",
            createdBy: "created by",
        },
        {
            id: "",
            imgUrl: "/img/quizimg.webp",
            title: "Quiz Name",
            ratings: "3.3",
            createdBy: "created by",
        },
        {
            id: "",
            imgUrl: "/img/quizimg.webp",
            title: "Quiz Name",
            ratings: "4.3",
            createdBy: "created by",
        },
        {
            id: "",
            imgUrl: "/img/quizimg.webp",
            title: "Quiz Name",
            ratings: "3.4",
            createdBy: "created by",
        },

           {
            id: "",
            imgUrl: "/img/quizimg.webp",
            title: "Quiz Name",
            ratings: "4.2",
            createdBy: "created by",
        },
           {
            id: "",
            imgUrl: "/img/quizimg.webp",
            title: "Quiz Name",
            ratings: "4.1",
            createdBy: "created by",
        },
           {
            id: "",
            imgUrl: "/img/quizimg.webp",
            title: "Quiz Name",
            ratings: "3.8",
            createdBy: "created by",
        }
    ]}) {

    
    return(
        <div className={styles.recentPublished}>
            <h1>{quizHeading}</h1>
            <ul>
                
                    {recentPublishedData.map((item) => (
                        <li>
                            <div key={item.id} className={styles.quizCard}>
                                <div className={styles.imgWrapper}>
                                    <img src={item.imgUrl} alt={item.title} width="200px" height="200px" />
                                    <Link to="/quiz" className={styles.playButton}>Play Quiz</Link>
                                </div>
                                <h3>{item.title}</h3>
                                <div className={styles.quizInfo}>
                                    <p> <span className={styles.ratings}>{item.ratings}</span><img src="/img/star.svg" width="18px" height="18px" alt="star" /> <span>{item.createdBy}</span></p> 
                                </div>
                            </div>
                        </li>
                    ))}
                
                
                
                
            </ul>
        </div>
    )
}