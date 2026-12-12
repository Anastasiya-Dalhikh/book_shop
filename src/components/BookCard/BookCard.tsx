import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import type { Book } from '../../types';
import styles from './BookCard.module.css';
import { useAppDispatch } from '../../store/hooks';
import { addToCart } from '../../store/cartSlice';

interface BookCardProps {
  book: Book;
}

export default function BookCard({ book }: BookCardProps) {
  const coverUrl = book.cover_i
    ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
    : 'https://via.placeholder.com/150x200?text=No+Cover';

  const bookId = book.key.replace('/works/', '');

  const dispatch = useAppDispatch(); 
    // 4. Функция добавления
  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault(); // Чтобы не сработал переход по ссылке, если кнопка внутри <Link>
    dispatch(addToCart(book));
  };

  return (
    <div className={styles.card}>
      <div className={styles.imageWrapper}>
        <Link to={`/book/${bookId}`}>
          <img src={coverUrl} alt={book.title} className={styles.cover} />
        </Link>
        <button className={styles.quickAdd} onClick={handleQuickAdd}  title="Добавить в корзину">
          <ShoppingCart size={18} />
        </button>
      </div>
      
      <div className={styles.info}>
        <Link to={`/book/${bookId}`} className={styles.titleLink}>
          <h3 className={styles.title}>{book.title}</h3>
        </Link>
        
        {/* Автор и год идут друг за другом под названием */}
        <p className={styles.author}>
          {book.author_name ? book.author_name.join(', ') : 'Автор неизвестен'}
        </p>
        <p className={styles.year}>
          {book.first_publish_year || 'Год не указан'}
        </p>
        
        {/* В самом низу осталась только цена */}
        <div className={styles.priceRow}>
          <span className={styles.price}>
            {book.price ? `${book.price.toFixed(2)} BYN` : '—'}
          </span>
        </div>
      </div>
    </div>
  );
}