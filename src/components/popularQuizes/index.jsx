import styles from "./popularQuizes.module.css";
export default function PopularQuizes(){

    const popularQuizes = [
        {
            id: "",
            title: "Quiz Name",
            imgUrl: "/img/quizimg.webp",
            ratings: "Ratings",
            createdBy: "Created By",
        },
        {
            id: "",
            title: "Quiz Name",
            imgUrl: "/img/quizimg.webp",
            ratings: "Ratings",
            createdBy: "Created By",
        },
        {
            id: "",
            title: "Quiz Name",
            imgUrl: "/img/quizimg.webp",
            ratings: "Ratings",
            createdBy: "Created By",
        },
        {
            id: "",
            title: "Quiz Name",
            imgUrl: "/img/quizimg.webp",
            ratings: "Ratings",
            createdBy: "Created By",
        },

        {
            id: "",
            title: "Quiz Name",
            imgUrl: "/img/quizimg.webp",
            ratings: "Ratings",
            createdBy: "Created By",
        },

        {
            id: "",
            title: "Quiz Name",
            imgUrl: "/img/quizimg.webp",
            ratings: "Ratings",
            createdBy: "Created By",
        }
    ]
    return(
        <div>
            <h1>Popular Quizzes Created by AI</h1>
            <ul>
                <li className={styles.popularCards}>
                    <div>
                        <div>
                            <img src="/img/quizimg.webp" alt="Quiz Name" width="100px" height="100px" />
                            <button className={styles.quizButton}>Take Quiz</button>
                        </div>
                        <h3>Quiz Name</h3>
                        <div className={styles.quizInfo}>
                            <p><span>Created By</span> Ratings</p>
                        </div>


                    </div>

                </li>
                <li className={styles.popularCards}>
                    <div>
                        <div>
                            <img src="/img/quizimg.webp" alt="Quiz Name" width="100px" height="100px" />
                            <button className={styles.quizButton}>Take Quiz</button>
                        </div>
                        <h3>Quiz Name</h3>
                        <div className={styles.quizInfo}>
                            <p><span>Created By</span> Ratings</p>
                        </div>


                    </div>

                </li>
                <li className={styles.popularCards}>
                    <div>
                        <div>
                            <img src="/img/quizimg.webp" alt="Quiz Name" width="100px" height="100px" />
                            <button className={styles.quizButton}>Take Quiz</button>
                        </div>
                        <h3>Quiz Name</h3>
                        <div className={styles.quizInfo}>
                            <p> Ratings <span>Created By</span> </p>
                        </div>


                    </div>

                </li>
            </ul>
        </div>
    )
}