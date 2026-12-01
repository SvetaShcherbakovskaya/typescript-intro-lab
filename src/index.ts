const title: string = "Мастер и Маргарита";
const author: string = "Михаил Булгаков";
const isAvailable: boolean = true;

function getBookInfo(title: string, author: string): string {
    return `${title} — ${author}`;
}
const getAvailabilityMessage =
    (isAvailable: boolean): string => {
    if (isAvailable) {
        return "Книга доступна";
    } else {
        return "Книга выдана";
    }
};

console.log(getBookInfo(title, author));
console.log(getAvailabilityMessage(isAvailable));
console.log(getAvailabilityMessage(false));

// Additional task

type Book = {
    title: string;
    author: string;
    isAvailable: boolean;
};

const book: Book = {
    title: "Гарри Поттер",
    author: "Джоан Роулинг",
    isAvailable: true
};

function getBookDetails(book: Book): string {
    return `${book.title} — ${book.author}. ${getAvailabilityMessage(book.isAvailable)}`;
}

console.log(getBookDetails(book));