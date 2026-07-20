import styles from "./subcategory.module.css";
import { Link } from "react-router-dom";

export default function Subcatogary({ subcategoryData = [], categoryId }) {
     if (!subcategoryData || subcategoryData.length === 0) {
    return (
      <div className={styles.empty}>
        <p>Empty Subcategory!</p>
      </div>
    );
  }

  return (
    <div className={styles.subcategory}>
        <Link
        to={`/category/subcategory/${categoryId}`}
        className={styles.link}
      >
        All ({subcategoryData.length})
      </Link>
      {subcategoryData.map((item) => (
        <Link
          key={item.id}
          to={`/subcategory/${item.id}`}
          className={styles.link}
        >
          {item.icon && (
            <img
              src={item.icon}
              alt={item.name}
              width="24"
              height="24"
            />
          )}

          <span>{item.name}</span>
        </Link>
      ))}
    </div>
  );
}