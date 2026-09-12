class Book {
    bookName: string;
    type: string;
    author: string;
    constructor(bookName: string, type: string, author: string) {
        this.bookName = bookName;
        this.type = type;
        this.author = author;
    }
}

class Library {
    name: string;
    location: string;
    books: Book[];

    constructor(name: string, location: string) {
        this.name = name;
        this.location = location;
        this.books = [];
    };

    addBook(book: Book) {
        this.books.push(book);
        console.log(book)
    };
    findBook(bookName: string) {
        const result = this.books.filter(book => book.bookName === bookName)
        return result;
    }
}

const book1 = new Book("Doraemon", "Comic", "Fujiko");
const book2 = new Book("Harry Potter", "Fantasy", "J.K. Rowling");
const book3 = new Book("Dế Mèn Phiêu Lưu Ký", "Novel", "Tô Hoài");

const library = new Library("My Library", "Hanoi");

library.addBook(book1);
library.addBook(book2);
library.addBook(book3);

console.log(library.findBook("Doraemon"));
