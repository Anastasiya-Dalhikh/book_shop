import { Link } from 'react-router-dom';
import { ArrowLeft, ShoppingBag } from 'lucide-react';
import { useAppSelector, useAppDispatch } from '../../../store/hooks'; // <-- Твой путь к store
import { removeFromCart, increaseQuantity, decreaseQuantity } from '../../../store/cartSlice';
import styles from './Cart.module.css';
import CartItem from '../../CartItem/CartItem';

export default function CartPage() {
  const dispatch = useAppDispatch();
  
  // Получаем товары из Redux
  const cartItems = useAppSelector((state) => state.cart.items);

  // Общая сумма
  const totalSum = cartItems.reduce(
    (sum, item) => sum + (item.book.price || 0) * item.quantity,
    0
  );

  if (cartItems.length === 0) {
    return (
      <div className={styles.empty}>
        <ShoppingBag size={64} color="#d97706" />
        <h2>Ваша корзина пуста</h2>
        <p>Но это никогда не поздно исправить!</p>
        <Link to="/" className={styles.backToShop}>Перейти к книгам</Link>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <Link to="/" className={styles.backLink}>
        <ArrowLeft size={18} /> Продолжить покупки
      </Link>
      
      <h1 className={styles.pageTitle}>Корзина</h1>

      <div className={styles.content}>
        <div className={styles.itemsList}>
          {cartItems.map((item) => (
            <CartItem
              key={item.book.key}
              book={item.book}
              quantity={item.quantity}
              onIncrease={() => dispatch(increaseQuantity(item.book.key))}
              onDecrease={() => dispatch(decreaseQuantity(item.book.key))}
              onRemove={() => dispatch(removeFromCart(item.book.key))}
            />
          ))}
        </div>

        <aside className={styles.summary}>
          <h2 className={styles.summaryTitle}>Ваш заказ</h2>
          
          <div className={styles.summaryRow}>
            <span>Товаров:</span>
            <span>{cartItems.reduce((acc, item) => acc + item.quantity, 0)} шт.</span>
          </div>
          
          <div className={styles.summaryRow}>
            <span>Доставка:</span>
            <span className={styles.free}>Бесплатно</span>
          </div>

          <div className={styles.summaryTotal}>
            <span>Итого:</span>
            <span>{totalSum.toFixed(2)} BYN</span>
          </div>

          <button className={styles.checkoutBtn}>
            Оформить заказ
          </button>
        </aside>
      </div>
    </div>
  );
}