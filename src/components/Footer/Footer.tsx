import { Link } from 'react-router-dom';
import { BookOpen, Phone, Mail, MapPin } from 'lucide-react';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Колонка 1: О магазине */}
          <div className={styles.col}>
            <Link to="/" className={styles.logo}>
              <BookOpen size={24} />
              <span>BookShop.by</span>
            </Link>
            <p className={styles.desc}>
              Лучший книжный магазин с доставкой по всей Беларуси. Тысячи книг на любой вкус.
            </p>
          </div>

          {/* Колонка 2: Навигация */}
          <div className={styles.col}>
            <h4 className={styles.title}>Покупателям</h4>
            <ul className={styles.links}>
              <li><Link to="/">Каталог</Link></li>
              <li><Link to="/search">Поиск</Link></li>
              <li><Link to="/favorites">Закладки</Link></li>
              <li><Link to="/cart">Корзина</Link></li>
            </ul>
          </div>

          {/* Колонка 3: Контакты */}
          <div className={styles.col}>
            <h4 className={styles.title}>Контакты</h4>
            <ul className={styles.contacts}>
              <li><MapPin size={16} /> г. Минск, пр-т Независимости, 1</li>
              <li><Phone size={16} /> +375 (29) 123-45-67</li>
              <li><Mail size={16} /> info@bookshop.by</li>
            </ul>
          </div>
        </div>
        
        <div className={styles.bottom}>
          <p>© {new Date().getFullYear()} BookShop.by — Дипломный проект</p>
        </div>
      </div>
    </footer>
  );
}