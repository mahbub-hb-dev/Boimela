import { Star } from "lucide-react"

const FeatureBook = ({book, onFeatureBook}) => {
  return (
    <button onClick={() => onFeatureBook(book.id)}>
        <Star color={book.featured ? 'red' : 'black'} />
    </button>
  )
}

export default FeatureBook
