import { Link, useNavigate } from 'react-router';
import { 
  ArrowLeftRight,
  Book,
  User,
  Users,
  X, 
} from 'lucide-react';

import { PageTitle } from '../../common/PageTitle/PageTitle';
import { ActionButton } from '../../common/Button';
import familyPhoto from '../../../assets/images/family-photo-sample.jpg';

import styles from './HamburgerMenu.module.css';

//======================ナビゲーションメニュー用の配列を用意=================
// アカウント関連メニュー
const accountMenuItems = [
  {
    label: '家族グループ選択',
    to: '/family-groups/select',
    Icon: ArrowLeftRight,
  },
  {
    label: 'マイページ',
    to: '/mypage',
    Icon: User,
  },
];

// 家族グループ選択後メニュー
const familyMenuItems = [
  {
    label: 'レシピ一覧',
    to: '/recipes',
    Icon: Book,
  },
  {
    label: '家族グループ',
    to: '/family-groups',
    Icon: Users,
  },
];


// =======================ここからハンバーガーメニューを記述============
export function HamburgerMenu({isMenuOpen, onMenuClose}) {
  const navigate = useNavigate();

  // レシピ作成ボタンの遷移を定義
  function handleRecipeCreateClick() {
    onMenuClose();
    navigate('/recipes/create');
  }

  // ----------------------ここからJSX---------------------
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
      <div className={styles.menuBody}>
        <nav className={styles.menuNavigation}>
          {/* アカウント関連メニュー */}
          {accountMenuItems.map(({ label, to, Icon }) =>(
            <Link
              key={label}
              to={to}
              className={`text-medium ${styles.menuLink}`}
              onClick={onMenuClose}
            > 
              <Icon size={24}/>
              <span>{label}</span>
            </Link>
          ))}

          <hr className={styles.menuDivider}/>

          {/* 表示確認用の家族名と写真 */}
          <div className={styles.groupInfo}>
            <PageTitle 
              familyName='山田家'
              size='small'
            />       
            <img
              src={familyPhoto}
              alt="家族写真のサンプル"
              className={styles.groupPhoto}
            />
          </div>
          
          {/* 家族グループ選択後メニュー */}
          {familyMenuItems.map(({ label, to, Icon}) => (
            <Link
              key={label}
              to={to}
              className={`text-medium ${styles.menuLink}`}
              onClick={onMenuClose}
            >
              <Icon size={24}/>
              <span>{label}</span>
            </Link>
          ))}
        </nav>

        {/* レシピ作成ボタン */}
        <div className={styles.recipeCreate}>
          <ActionButton
            variant='recipe'
            width='full'
            type='button'
            onClick={handleRecipeCreateClick}
          >
            レシピ<br />作成
          </ActionButton>
        </div>
      </div>
    </div>
  );
}
