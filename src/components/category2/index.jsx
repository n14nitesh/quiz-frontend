import { Link } from "react-router-dom";
import styles from "./category.module.css";

export default function Category2({heading2, title, imgUrl, path, cls}) {
    return(
        <div className={`${styles.category} ${styles[cls]}`}>
            {heading2 && <h1>{heading2}</h1>}
            <ul>
                <li>
                    <Link to={path}>{title}</Link>
                    <img src={imgUrl} alt={title} width="30px" height="30px" /> 
                </li>
          
            </ul>
        </div>
    )
}