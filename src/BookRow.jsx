import React from 'react'
import BookDetails from './BookDetails'
import FeatureBook from './FeatureBook'

const BookRow = ({book, onFeatureBook}) => {

  return (
    <div className="flex items-center justify-between p-4 border border-gray-300 rounded">
        <BookDetails title = {book.title} author = {book.author} />
        <FeatureBook book = {book} onFeatureBook = {onFeatureBook} />
    </div>
  )
}

export default BookRow
