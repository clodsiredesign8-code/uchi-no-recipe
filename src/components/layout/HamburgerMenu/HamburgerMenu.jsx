import { Link, useNavigate } from 'react-router';
import { Book, X } from 'lucide-react';

import { Button } from '../../common/Button/Button';

import styles from './HamburgerMenu.module.css';

// =======================ここからハンバーガーメニューを記述============
export function HamburgerMenu({isMenuOpen, onMenuClose}) {
  const navigate = useNavigate();

  // レシピ作成ボタンの遷移を定義
  function handleRecipeCreateClick() {
    onMenuClose();
    navigate('/recipes/create');
  }

  return(
    // isMenuOpenがtrueだったらmenuOpenというクラス名も付ける 
    <div className={`${styles.menu} ${isMenuOpen ? styles.menuOpen : ''}`}>

      {/* 上部：ヘッダーと重なる部分と×ボタン */}
      <div className={styles.menuHeader}>
        {/* バツボタン */}
        <button
          type='button'
          className={styles.closeButton}
          onClick={onMenuClose}
        >
          <X size={32} />
        </button>
      </div>

      {/* ナビゲーションメニュー */}
      <nav className={styles.menuBody}>
        {/* レシピ一覧 */}
        <Link
          to='/recipes'
          className={`text-medium ${styles.menuLink}`}
          onClick={onMenuClose}
        > 
          <Book size={24}/>
          <span>レシピ一覧</span>
        </Link>
        {/* 後にナビゲーションを追加予定 */}

        {/* レシピ作成ボタン */}
        <Button
          variant='recipe'
          type='button'
          onClick={handleRecipeCreateClick}
        >
          レシピ<br />作成
        </Button>
      </nav>
    </div>
  );
}