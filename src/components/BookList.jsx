/* renderiza a lista de livros recebida, exibindo somente título e ano de publicação (sem capa ou descrição na lista). */
import {extractYear} from "../utils/extractYear";

export default function BookList({books, onSelectBook}) {
    return (
        <ul className="book-list">
            {books.map((book, index) => (
                <li
                    key={book.number ?? book.id ?? `${book.title}-${index}`}
                    className="book-item"
                >
                    <button
                        type="button"
                        className="book-button"
                        onClick={() => onSelectBook(book)}
                    >
                        <span className="book-title">{book.title}</span>
                        <span className="book-year">{extractYear(book.releaseDate)}</span>
                    </button>
                </li>
            ))}
        </ul>
    );
}
