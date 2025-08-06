import React from "react";
import styles from "./headerNav.module.scss";
import { Link } from "react-router-dom";

function HeaderNav(){
  return(
    <div className={styles.headerNav}>
      <div className="container">
        <div className={styles.navInner}>
          <Link className={styles.navLink} to="/">Курсы обучения</Link>
          <Link className={styles.navLink} to="/">Вебинары</Link>
          <Link className={styles.navLink} to="/">Видео-уроки</Link>
          <Link className={styles.navLink} to="/">Блог</Link>
          <Link className={styles.navLink} to="/">О нас</Link>
          <Link className={styles.navLink} to="/">Прайс</Link>
          <Link className={styles.navLink} to="/">Рассписание</Link>
          <Link className={styles.navLink} to="/">Акции</Link>
          <Link className={styles.navLink} to="/">Магазин</Link>
        </div>
      </div>
    </div>
  )
};

export default HeaderNav