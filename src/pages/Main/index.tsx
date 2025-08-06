import React from "react";
import styles from "./main.module.scss";
import heroImg from "../../app/assets/images/heroImg.png";
import Counter from "../../widgets/Counter";
import mainBg from "../../app/assets/images/mainBg.svg";
import Courses from "../../components/Courses";

function Main(){
  return(
    <div className={styles.main}>
      <div className={styles.hero}>
        <div className="container">
          <div className={styles.heroInner}>
            <div className={styles.heroInnerContent}>
              <p className={styles.heroInnerSubText}>Бесплатный вебинар</p>
              <h2>ПРОФЕССИЯ КОСМЕТОЛОГ</h2>
              <p className={styles.heroText}>Приглашаем на бесплатный вебинар для профессиональных косметологов и интересующихся этой профессией</p>
              <div className={styles.heroBtnBox}>
                <button className={styles.heroBtn}>Зарегистрироваться</button>
                <button className={styles.heroBtn}>Узнать подробнее</button>
              </div>
            </div>
            <div className={styles.heroInnerImg}>
              <img alt="heroImg" src={heroImg}/>
            </div>
          </div>
        </div>
      </div>
        <div className={styles.courses}>
          <div className="container">
             <div className={styles.heroBottom}>
              <div className={styles.heroBottomItem}>
                <Counter end={4000}/>
                <p>Сертификатов мы выдали</p>
              </div>
              <div className={styles.heroBottomItem}>
                <Counter end={3500}/>
                <p>Моделейв нашей базе</p>
              </div>
              <div className={styles.heroBottomItem}>
                <Counter end={1500}/>
                <p>Специалистов мы обучили</p>
              </div>
              <div className={styles.heroBottomItem}>
                <Counter end={5500}/>
                <p>Довольных клиентов</p>
              </div>
             </div>
             <img className={styles.mainBg} alt="mainBg" src={mainBg}/>
             <h3 className={styles.coursesTitle}>Курсы обучения</h3>
             <Courses/>
          </div>
        </div>
    </div>
  )
};

export default Main;