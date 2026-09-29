interface Book {
    bookId: string;
    bookName: string;
};
let book1: Book = { bookId: "B001", bookName: "Toán 12" };
let book2: Book = { bookId: "B002", bookName: "Ngữ Văn 12" };
let book3: Book = { bookId: "B003", bookName: "Tiếng Anh 12" };

class Library {
    libraryName: string;
    location: string;
    books: Book[];

    constructor(libraryName: string, location: string) {
        this.libraryName = libraryName;
        this.location = location;
        this.books = [];
    };

    //Method addBook để thêm sách vào thư viện 
    addBook(book: Book): void {
        this.books.push(book);
    };

    //Method findBook để tìm sách theo tiêu đề
    findBook(bookNameFilter: string) {
        const result = this.books.filter(book => book.bookName.toLowerCase().includes(bookNameFilter.toLowerCase()));
        for (let i = 0; i < result.length; i++) {
            console.log(`Mã sách: ${result[i].bookId}`);
            console.log(`Tên sách: ${result[i].bookName}`);
            console.log('');
        };
    };
};
let library1 = new Library("Thư viện Hà Nội", "Số 1 Hoàn Kiếm");
library1.addBook(book1);
library1.addBook(book2);
library1.addBook(book3);
library1.findBook("ngữ");