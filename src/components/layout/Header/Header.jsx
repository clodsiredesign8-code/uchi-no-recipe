import { useContext } from "react";
import { Link } from "react-router";
import { Menu } from "lucide-react";

import { AuthContext } from "../../../contexts/AuthContext";

import logo from '../../../assets/images/logo.svg';
import cat from '../../../assets/images/cat.svg';
import headerSP from '../../../assets/images/header-sp.svg';
import headerPC from '../../../assets/images/header-pc.svg';

import styles from './Header.module.css';

export function Header({onMenuClick}) {
  const { isLoggedIn } = useContext(AuthContext);
  
  return(
    <header className={styles.header}>
      {/* 背景画像 */}
      <picture>
        <source media="(min-width: 768px)" srcSet={headerPC} />
        <img
          src={headerSP}
          alt="屋根のヘッダー"
          className={styles.background}
        />
      </picture>

      <div className={ styles.contents}>
        {/* TOPへ戻るロゴ */}
        <Link 
          to={ isLoggedIn ? "/recipes" : "/"} 
          className={styles.logoLink}
        >
          <img 
            src={logo} 
            alt="うちのレシピ"
            className={styles.logo} 
          />
        </Link>  

        {/* 猫の装飾 */}
        <img src={cat} alt="歩く猫" className={styles.cat} />

        {/* ハンバーガーメニュー */}
        {isLoggedIn && (
          <button
            type="button"
            className={styles.menuButton}
            onClick={onMenuClick}
            aria-label="メニューを開く"
          >
            <Menu size={28} />
          </button>
        )}
      </div>
    </header>
  );
}