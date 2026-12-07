import React, { useContext } from 'react';
import { ShopContext } from '../context/Shop';
import { assets } from '../assets/assets';

const Search = () => {
  const { search, setSearch, showSearch, setShowSearch } = useContext(ShopContext);

  return showSearch ? (
    <div className='search-bar-container'>
      <div className='search-bar'>
        <input
          value={search}
          type='text'
          placeholder='  Search..'
          onChange={(e) => setSearch(e.target.value)}
          className='input-container'
        />
        <img
          className='search-image'
          src={assets.search_icon}
          alt="Search"
        />
      </div>

      <img
        onClick={() => setShowSearch(false)}
        src={assets.x_mark}
        className='cross-icon'
        alt="Close search"
      />
    </div>
  ) : null;
};

export default Search;
