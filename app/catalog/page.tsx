import CatalogList from "./components/CatalogList/CatalogList";
import Filters from "./components/Filters/Filters";
import styles from "./page.module.css";

export default async function CatalogPage() {

  return (
    <div className="container">
      <div className={styles.wrapper}>
        <Filters />
        <CatalogList/>
      </div>
    </div>
  );
}
