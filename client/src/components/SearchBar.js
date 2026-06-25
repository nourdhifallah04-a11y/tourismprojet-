import React from 'react';
import './SearchBar.css';

const SearchBar = ({ searchData, setSearchData, onSearch }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setSearchData({ ...searchData, [name]: value });
  };

  return (
    <form className="search-bar" onSubmit={onSearch}>
      <div className="search-input-group">
        {/* Champ WHERE TO? */}
        <div className="search-field">
          <input
            type="text"
            name="where"
            placeholder="WHERE TO? (e.g. Djerba, Hammamet)"
            value={searchData.where}
            onChange={handleChange}
            className="search-input"
          />
          <span className="search-icon">📍</span>
        </div>

        {/* Champ WHEN? */}
        <div className="search-field">
          <input
            type="date"
            name="when"
            placeholder="WHEN?"
            value={searchData.when}
            onChange={handleChange}
            className="search-input"
          />
          <span className="search-icon">📅</span>
        </div>

        {/* Champ TRAVEL TYPE */}
        <div className="search-field">
          <select
            name="type"
            value={searchData.type}
            onChange={handleChange}
            className="search-input search-select"
          >
            <option value="">TRAVEL TYPE</option>
            <option value="flights">✈ Flights</option>
            <option value="hotels"> Hotels</option>
            <option value="cars">Cars</option>
            <option value="tours"> Tours</option>
          </select>
          <span className="search-icon">👥</span>
        </div>

        {/* Bouton FIND NOW */}
        <button type="submit" className="search-btn">
          FIND NOW
        </button>
      </div>
    </form>
  );
};

export default SearchBar;