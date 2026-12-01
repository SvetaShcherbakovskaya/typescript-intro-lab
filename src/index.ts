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

