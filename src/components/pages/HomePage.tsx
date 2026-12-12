import { mockBooks } from "../../utils/mockData";
import BookCard from "../BookCard/BookCard";


export default function HomePage() {
  return (
    <div>
      <h1>Главная страница</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '20px', marginTop: '20px' }}>
        {mockBooks.map(book => <BookCard key={book.key} book={book} />)}
      </div>
    </div>
  );
}