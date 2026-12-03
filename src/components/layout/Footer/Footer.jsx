import twoPots from '../../../assets/images/two-pots.svg';

import styles from './Footer.module.css'

export function Footer() {
  return(
    <footer className={styles.footer}>

      <img 
        src={twoPots} 
        alt="2つの鍋" 
        className={styles.twoPots}
      />
    </footer>
  );
}
