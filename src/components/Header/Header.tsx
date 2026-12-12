import { Link } from 'react-router-dom';
import { Search, ShoppingCart, Heart, User, BookOpen } from 'lucide-react';
import styles from './Header.module.css';
import { useAppSelector } from '../../store/hooks';

export default function Header() {
      // Считаем общее количество книг в корзине
  const cartCount = useAppSelector((state) => 
    state.cart.items.reduce((sum, item) => sum + item.quantity, 0)
  );
  
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        {/* Красивый логотип с иконкой книги */}
        <Link to="/" className={styles.logo}>
          <BookOpen size={28} className={styles.logoIcon} />
          <span>BookShop.by</span>
        </Link>

        {/* Поиск с иконкой внутри */}
        <form className={styles.searchForm} onSubmit={(e) => e.preventDefault()}>
          <Search size={18} className={styles.searchIcon} />
          <input 
            type="text" 
            placeholder="Найти книгу или автора..." 
            className={styles.searchInput} 
          />
        </form>

        {/* Кнопки действий */}
        <div className={styles.actions}>
          <Link to="/favorites" className={styles.actionBtn}>
            <Heart size={20} />
            <span className={styles.actionText}>Закладки</span>
          </Link>
          
          <Link to="/cart" className={styles.actionBtn}>
            <div className={styles.cartIconWrapper}>
              <ShoppingCart size={20} />
              {cartCount > 0 && <span className={styles.badge}>{cartCount}</span>}
            </div>
            <span className={styles.actionText}>Корзина</span>
          </Link>

          <button className={styles.loginBtn}>
            <User size={20} />
            <span>Войти</span>
          </button>
        </div>
      </div>
    </header>
  );
}