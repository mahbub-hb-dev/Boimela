
import { useState } from 'react'
import BookList from './BookList'
import Header from './Header'
import Search from './Search'

const Boimela = () => {

    const initialBooks = [
    {
        id: 1,
        title: "Padma Nadir Majhi",
        author : "Manik Bandopaddhay",
        featured: false
    },
    {
        id: 2,
        title: "Alor Pothe",
        author : "Humayun Ahmed",
        featured: false
    },
    {
        id: 3,
        title: "Sojan Badiar Ghat",
        author : "Abdul Gaffar Choudhury",
        featured: false
    },
    {
        id: 4,
        title: "Bidrohi",
        author : "Kazi Nazrul Islam",
        featured: false
    },
    {
        id: 5,
        title: "Gitanjali",
        author : "Ravindranath Thakur",
        featured: false
    },
    {
        id: 6,
        title: "1984",
        author : "George Orwell",
        featured: false
    },
    {
        id: 7,
        title: "Animal Farm", 
        author : "George Orwell",
        featured: false
    },
    {
        id: 8,
        title: "Kokhono Megh Kokhono Rod",
        author : "Humayun Ahmed",
        featured: false
    }
  ]

  const [books, setBooks] = useState(initialBooks);
  const [searchTerm, setsearchTerm] = useState('');
  const toggleFeatured = (id) => {
    setBooks(books.map(book => book.id === id ? {...book, featured : !book.featured} : book));
  }

  console.log(books)

  return (
    <div className=' p-4'>
        <Header />
        <Search searchTerm = {searchTerm} onSearchBook = {setsearchTerm} />
        <BookList searchTerm = {searchTerm} books = {books} onFeatureBook={toggleFeatured} />
    </div>
  )
}

export default Boimela
