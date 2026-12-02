import { Link } from "react-router";
import logo from '../../../assets/images/logo.svg';
import styles from './Header.module.css';

export function Header({
  isLoggedIn = false,
  onMenueClick
}) {
  return(
    <header className={styles.header}>
      <div className={`container ${styles.contents}`}>
        {/* TOPへ戻るロゴ */}
        <Link to="/" className={styles.logoLink}>
          <img src={logo} alt="うちのレシピ" />
        </ Link>  

      </div>
    </header>
  );
}