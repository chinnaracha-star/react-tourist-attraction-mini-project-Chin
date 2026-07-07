function SearchBar({ value, onChange }) {
  return (
    <label className="search-bar">
      <span className="search-bar__label">ค้นหาที่เที่ยว</span>
      <input
        onChange={(e) => onChange(e.target.value)}
        className="search-bar__input"
        type="search"
        value={value}
        placeholder="หาที่เที่ยวแล้วไปกัน ..."
        aria-label="ค้นหาสถานที่ท่องเที่ยว"
      />
    </label>
  );
}

export default SearchBar;
