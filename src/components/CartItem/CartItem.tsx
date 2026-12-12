import { Trash2, Minus, Plus } from 'lucide-react';
import type { Book } from '../../types';
import styles from './CartItem.module.css';

interface CartItemProps {
  book: Book;
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
  onRemove: () => void;
}

export default function CartItem({ book, quantity, onIncrease, onDecrease, onRemove }: CartItemProps) {
  const coverUrl = book.cover_i
    ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
    : 'https://via.placeholder.com/100x150?text=No+Cover';

  return (
    <div className={styles.item}>
      {/* Картинка */}
      <img src={coverUrl} alt={book.title} className={styles.cover} />

      {/* Информация о книге */}
      <div className={styles.info}>
        <h3 className={styles.title}>{book.title}</h3>
        <p className={styles.author}>{book.author_name?.join(', ') || 'Неизвестен'}</p>
        <p className={styles.price}>{book.price?.toFixed(2)} BYN</p>
      </div>

      {/* Управление количеством */}
      <div className={styles.controls}>
        <div className={styles.quantity}>
          <button onClick={onDecrease} className={styles.qtyBtn} disabled={quantity <= 1}>
            <Minus size={16} />
          </button>
          <span className={styles.qtyValue}>{quantity}</span>
          <button onClick={onIncrease} className={styles.qtyBtn}>
            <Plus size={16} />
          </button>
        </div>

        <button onClick={onRemove} className={styles.removeBtn} title="Удалить">
          <Trash2 size={18} />
        </button>
      </div>

      {/* Итоговая цена за этот товар */}
      <div className={styles.total}>
        {((book.price || 0) * quantity).toFixed(2)} BYN
      </div>
    </div>
  );
}