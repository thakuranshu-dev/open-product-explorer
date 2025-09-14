import styles from './productCard.module.css'
function ProductItem({product, isFavourite, onToggleFavourite}){
  return(
    <div className={styles.pr_card} >
      <img className={styles.pr_image} src={product.thumbnail} alt={product.title} />
      <h3 className={styles.pr_title }>{product.title}</h3>
      <p className={styles.pr_desc} >{product.description}</p>
      <h5 className={styles.pr_category} >Category: {product.category}</h5>
      <h5 className={styles.pr_price} >Price: ${product.price}</h5>
      <h5 className={styles.pr_price} >Rating: {product.rating}</h5>

      <button onClick={onToggleFavourite} className={isFavourite ? styles.favBtn : styles.addFav} >
        {isFavourite ? "★ Remove from Favourites" : "☆ Add to Favourites"}
      </button>
    </div>
  )
}

export {ProductItem}