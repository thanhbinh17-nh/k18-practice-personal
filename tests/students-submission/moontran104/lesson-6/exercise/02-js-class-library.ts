//  Bai tap 3

interface Books {
  title: string;
  author: string;
}

class Library {
  name: string;
  location: string;
  books: Books[];
  constructor(name: string, location: string) {
    this.name = name;
    this.location = location;
    this.books = [];
  }

  addBook(book: Books): void {
    this.books.push(book);
  }

  findBook(title: string): Books | undefined {
    return this.books.find(book => book.title === title);
  }
}

// Test the Library class
const library1 = new Library("City Library", "123 Main St");
library1.addBook({ title: "Book 1", author: "Author A" });
library1.addBook({ title: "Book 2", author: "Author B" });
library1.addBook({ title: "Book 3", author: "Author C" });
console.log(library1.findBook("Book 2")); // { title: "Book 2", author: "Author B" }
console.log(library1.findBook("Book 4")); // undefined