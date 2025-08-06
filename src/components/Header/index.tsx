import React, { useState } from "react";
import styles from "./header.module.scss";
import { Link } from "react-router-dom";
import logo from "../../app/assets/images/logo.svg";
import call from "../../app/assets/icons/call.svg";
import facebook from "../../app/assets/icons/facebook.svg";
import instagram from "../../app/assets/icons/instagram.svg";
import russiaFlag from "../../app/assets/images/russia.svg";
import downMiniArrow from "../../app/assets/icons/downMiniArrow.svg";
import uzbekistanFlag from "../../app/assets/images/uzbekistan.png";
import unitedStates from "../../app/assets/images/unitedStates.png";


type LanguageOptions = {
  code: string;
  label: string;
  flag: any;
}

const languages: LanguageOptions[] = [
  { code: 'ru' , label: 'Русский', flag: russiaFlag},
  { code: 'en' , label: 'English', flag: unitedStates},
  { code: 'uz' , label: "O'zbek", flag: uzbekistanFlag},
]

function Header() {

  const [selectedLang, setSelectedLang] = useState<LanguageOptions>(languages[0]);
  const [openLangDrop, setOpenLangDrop] = useState(false);

  const handleSelect = (lang: LanguageOptions) => {
    setSelectedLang(lang);
    setOpenLangDrop(false);
  }

  return(
    <div className={styles.header}>
      <div className="container">
        <div className={styles.headerInner}>
          <Link className={styles.logoBox} to="">
            <img src={logo} alt="logo"/>
          </Link>
          <div className={styles.headerWrap}>
            <Link className={styles.callLink} to="">
             <img src={call}/>
               0 (800) 508-622
            </Link>
            <div className={styles.socialLinks}>
              <Link className={styles.socialLink} to="">
                <img src={facebook} alt="facebook"/>
               </Link>
               <Link className={styles.socialLink} to="">
                <img src={instagram} alt="instagram"/>
               </Link>
            </div>
            <div className={styles.langDrop}>
              <button 
                onClick={() => setOpenLangDrop(!openLangDrop)}
                className={styles.langDropBtn}>
                <img className={styles.flagImg} alt="flag" src={selectedLang.flag}/>
                <img alt="downMiniArrow" src={downMiniArrow}/>
              </button>

              {
                openLangDrop && (
                  <ul className={styles.langDropList}>
                    {
                      languages.map((lang, index) => (
                        <li 
                          onClick={() => handleSelect(lang)}
                          className={styles.langDropItem}
                          key={index}>
                          <img className={styles.miniFlagImg} alt="flag" src={lang.flag}/>
                          <p>{lang.label}</p>
                        </li>
                      ))
                    }
                  </ul>
                )
              }
            </div>
          </div>
        </div>
      </div>
    </div>
  )
};

export default Header;