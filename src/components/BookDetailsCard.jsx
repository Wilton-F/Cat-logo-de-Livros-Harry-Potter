/* exibe o card do livro selecionado com título, ano, capa (cover), descrição (description) e número de páginas (pages, quando disponível), além de um botão para fechar/limpar a seleção e voltar à lista sem refazer a busca. */
import { extractYear} from '../utils/extractYear';

export default function BookDetailsCard({ book, onClose }) {
    if (!book) {
        return null;
    }

    const hasPages = book.pages !== undefined && book.pages !== null && book.pages !== '';

    return (
        <section className="details-card" aria-label="Detalhes do livro">
            <button type="button" className="close-button" onClick={onClose}>
                Fechar detalhes
            </button>

            <h2>{book.title}</h2>

            <p>
                <strong>Ano de publicação:</strong> {extractYear(book.releaseDate)}
            </p>

            {book.cover && (
                <img src={book.cover} alt={`Capa do livro ${book.title}`} className="book-cover" />
            )}
            <p>
                <strong>Descrição:</strong> {book.description || "Descrição não disponível."}
            </p>

            {hasPages && (
                <p>
                    <strong>Número de páginas:</strong> {book.pages}
                </p>
            )}
        </section>
    );
}