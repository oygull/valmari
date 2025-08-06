import React, {useEffect, useRef, useState} from "react";
import styles from "./courses.module.scss";
import coursesArr from "../../app/data/coursesArr";
import {Swiper, SwiperSlide} from "swiper/react";
import {Swiper as SwiperClass} from 'swiper/types';
import { Pagination , Navigation, Autoplay} from "swiper/modules";
import 'swiper/css';
import 'swiper/css/pagination'
import vector from "../../app/assets/icons/vector.svg";
import prevArrow from "../../app/assets/icons/prevArrow.svg";
import nextArrow from "../../app/assets/icons/nextArrow.svg";

function Courses(){

  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const [swiperInstance, setSwiperinstance] = useState<SwiperClass | null> (null)

  useEffect(() => {
      if(swiperInstance && swiperInstance.params.navigation){
            const nav = swiperInstance.params.navigation as{
              prevEl?: HTMLElement | null;
              nextEl?: HTMLElement | null;
            };

            if (prevRef.current && nextRef.current){
               nav.prevEl = prevRef.current;
               nav.nextEl = nextRef.current;

               swiperInstance.navigation.destroy();
               swiperInstance.navigation.init();
               swiperInstance.navigation.update();
            }
          }
  }, [swiperInstance]);

  return(
    <div className={styles.courses}>
      <Swiper
        modules = {[Pagination, Navigation, Autoplay]}
        pagination={{clickable: true}}
        spaceBetween={50}
        slidesPerView={3}
        style={{ padding: "0 16px 30px 16px"}}
        navigation={{
          prevEl: prevRef.current,
          nextEl: nextRef.current,
        }}
       onSwiper={setSwiperinstance}
       loop={true}
       autoplay={{
        delay: 3000,
        disableOnInteraction: false
       }}
      >
        {
        coursesArr.map((course) => (
         <SwiperSlide className={styles.coursesItem} key={course.courseId}>
            <div className={styles.courseContent}>
              <div className={styles.courseTop}>
                <p>Курс для медиков</p>
                <img alt="vector" src={vector}/>
              </div>
              <h4 style={{color: course.courseColor}} className={styles.itemTitle}>{course.coursesName}</h4>
              <p style={{backgroundColor: course.courseColor}} className={styles.courseFormat}>{course.courseFormat}</p>
              <p className={styles.courseDate}>{course.courseDate}</p>
              <div className={styles.courseBody}>
                <div className={styles.courseBodyInner}>
                  <div style={{backgroundColor: course.courseColor}} className={styles.courseLine}></div>
                  <p>{course.courseDesc}</p>
                </div>
                <img alt="courseImg" src={course.courseImg}/>
              </div>
              <p className={styles.coursePlaces}>{course.courseFreePlace}</p>
            </div>
            <div className={styles.courseBtns}>
              <button style={{backgroundColor: course.courseColor}}>Зарегистрироваться</button>
              <button style={{backgroundColor: `${course.courseColor}1A`, color: course.courseColor}} >Подробнее</button>
            </div>
         </SwiperSlide>
        ))
      }
      </Swiper>
      <div className={styles.navBtns}>
        <button className={styles.prevBtn} ref={prevRef}>
          <img alt="prevArrow" src={prevArrow}/>
        </button>
        <button className={styles.nextBtn} ref={nextRef}>
          <img alt="nextArrow" src={nextArrow}/>
        </button>
      </div>
    </div>
  )
};

export default Courses;