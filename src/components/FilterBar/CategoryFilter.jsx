import styles from './filterBar.module.css';
function CategoryFilter({categories, selectedCategory, onChange}){
  return(
    <div className={styles.filterBar}>
      {/* <label htmlFor="category">Filter by Category: </label> */}
      <select
        id="category"
        value={selectedCategory}
        onChange={(e) => onChange(e.target.value)}
        className={styles.selectFilter}
      >
        <option value="">Filter by: All</option>
      {categories.map(
        (category, index) => (
          <option key={index} value={category}>
            Filter by: {category}
          </option>
        ))
      }
    </select>
    </div>
  )
}

export {CategoryFilter}