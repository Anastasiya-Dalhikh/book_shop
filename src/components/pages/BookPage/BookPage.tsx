import { useParams, Link } from 'react-router-dom';
import styles from './BookPage.module.css';
import { mockBooks } from '../../../utils/mockData';
import SelectedBook from '../../SelectedBook/SelectedBook';


export default function BookPage() {
  const { id } = useParams<{ id: string }>();
//   const dispatch = useAppDispatch(); // <-- Подключаем dispatch

  // Ищем книгу в заглушке
  const book = mockBooks.find((b) => b.key === `/works/${id}`);

  if (!book) {
    return (
      <div className={styles.error}>
        Книга не найдена. <Link to="/">Вернуться на главную</Link>
      </div>
    );
  }

//    const handleAddToCart = (bookToAdd: Book) => {
//     dispatch(addToCart(bookToAdd)); // <-- Отправляем в Redux
//   };

  return (
    <div className={styles.page}>
      <Link to="/" className={styles.backLink}>← Назад к книгам</Link>
      
      {/* Передаем найденную книгу onAddToCart={handleAddToCart}в компонент */}
      <SelectedBook book={book} />
    </div>
  );
}