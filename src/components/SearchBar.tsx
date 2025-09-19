import React, { useState } from 'react'

type SearchBarProps = {
    onSearch:(query:string)=>void;
}

const SearchBar = ({onSearch}:SearchBarProps) => {
    const[query,setQuery] = useState("");
    const handleSubmit = (e:React.FormEvent)=>{
        e.preventDefault();
        if (!query.trim()) {
            return;
        }
        onSearch(query);
    }
  return (
    <form onSubmit={handleSubmit} className='search-bar'>
        <input 
         type="text"
         value={query}
         placeholder='Search Movies...'
         onChange={(e)=>setQuery(e.target.value)} 
        />
        <button type="submit">Search</button>
    </form>
  )
}

export default SearchBar