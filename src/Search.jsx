import React from 'react'

const Search = ({ searchTerm, onSearchBook }) => {
  return (
    <form>
      <input 
        type="text"
        value={searchTerm}
        onChange={(event) => onSearchBook(event.target.value)}
        placeholder='Search by books title...' 
        className='w-full p-2 border border-gray-300 rounded mb-4'
      />
    </form>
  )
}

export default Search
 