import { ShoppingCart, Heart } from 'lucide-react';
import type { Book } from '../../types';
import styles from './SelectedBook.module.css';
import { useAppDispatch } from '../../store/hooks';
import { addToCart } from '../../store/cartSlice';

interface SelectedBookProps {
  book: Book;
  onAddToCart?: (book: Book) => void;
}

export default function SelectedBook({ book, onAddToCart }: SelectedBookProps) {
  const coverUrl = book.cover_i
    ? `https://covers.openlibrary.org/b/id/${book.cover_i}-L.jpg`
    : 'https://via.placeholder.com/400x600?text=No+Cover';

    const dispatch = useAppDispatch(); // <-- Подключаем dispatch

      // 2. Создаем локальный обработчик клика
    const handleAddToCart = () => {
    dispatch(addToCart(book));
  };
    
  return (
    <div className={styles.content}>
      <div className={styles.imageSection}>
        <img src={coverUrl} alt={book.title} className={styles.cover} />
      </div>

      <div className={styles.infoSection}>
        <h1 className={styles.title}>{book.title}</h1>
        
        <p className={styles.author}>
          Автор: <span>{book.author_name?.join(', ') || 'Неизвестен'}</span>
        </p>
        
        <p className={styles.year}>
          Год издания: {book.first_publish_year || '—'}
        </p>

        <div className={styles.subjects}>
          {book.subject?.map((sub) => (
            <span key={sub} className={styles.tag}>{sub}</span>
          ))}
        </div>

        <div className={styles.description}>
          <h3>Описание</h3>
          <p>{book.description || 'Описание отсутствует.'}</p>
        </div>

        <div className={styles.buyBox}>
          <span className={styles.price}>
            {book.price ? `${book.price.toFixed(2)} BYN` : 'Цена не указана'}
          </span>
          
          <div className={styles.buttons}>
            <button className={styles.favBtn} title="В закладки">
              <Heart size={20} />
            </button>
            <button 
              className={styles.addBtn} 
              onClick={handleAddToCart}
            >
              <ShoppingCart size={20} />
              В корзину
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}