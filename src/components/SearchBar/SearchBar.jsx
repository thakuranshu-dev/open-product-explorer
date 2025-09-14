import { useState } from "react";
import styles from './searchBar.module.css';
function SearchBar({setName, onClick}){
  const [searchInput, setSearchInput] = useState('');

  const onInputChange = (e)=>{
    setSearchInput(e.target.value);
  }

  const handleClick = ()=> {
    setName(searchInput) 
    onClick()
    };

  return(
    <div className={styles.searchWrapper}>
      <form name="searchForm" >
        <input 
        type="text" 
        name="searchBar" 
        placeholder="Search by name"
        onChange={onInputChange} 
        className={styles.searchBar}
        />

        <button 
        type="button" 
        onClick={handleClick}
        className={styles.searchBtn}
        >Search</button>

    </form>
    </div>
  )
}

export {SearchBar}