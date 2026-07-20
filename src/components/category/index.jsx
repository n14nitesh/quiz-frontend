import { Link } from "react-router-dom";
import styles from "./category.module.css";
export default function Category({ 
    catData = [
        {
        title:"Nitesh Kumar",
        id:"1",
        iconUrl:"/img/start.svg",
        path:"/"
    },
    {
        title:"Nitesh Kumar",
        id:"1",
        iconUrl:"/img/start.svg",
        path:"/"
    },

], heading = "Select a Category"
}) {

    return(
        <div className={styles.category}>
            <h2>{heading}</h2>
            <ul>
            {
                catData.map((item) => (
                    <li  key={item.id}>
                        <Link to={item.path}>
                            <img src={item.iconUrl} alt={item.title} title={item.title} width="30px" height="30px" />
                        {item.title}
                        </Link>
                </li>
                ))
                }
            </ul>
        </div>
    )
}