import { useState, useEffect } from "react";
import {ProductItem} from "../ProductCard/ProductCard"
import {CategoryFilter} from '../FilterBar/CategoryFilter'
import { SearchBar } from "../SearchBar/SearchBar";
import styles from './productList.module.css';

function ProductList(){
  const [products, setProducts] = useState([]);
  const [categories, setCatogries] = useState([]);
  const [favourites, setFavourites] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [searchByName, setSearchByName] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const baseURL = 'https://dummyjson.com/products';

  useEffect(()=>{
    fetch('https://dummyjson.com/products/category-list')
      .then(resp => resp.json())
      .then((categories_list) => setCatogries(categories_list))
      .catch((e)=> console.error("Unable to fetch category lsit: ", e))

    const savedFavourite = JSON.parse(localStorage.getItem("favourites")) || [];
    setFavourites(savedFavourite);
  },[])

  useEffect(() => {
    if(selectedCategory === ""){
      fetch(baseURL)
      .then(res => res.json())
      .then(({ products }) => setProducts(products))
      .catch(e => console.error("Unable to fetch product", e))
      .finally(() => setIsLoading(false));
    }
    else {
      fetch(baseURL+`/category/${selectedCategory}`)
      .then(res => res.json())
      .then(({ products }) => setProducts(products))
      .catch(e => console.error("Unable to fetch product", e))
      .finally(() => setIsLoading(false));
    }
  }, [selectedCategory]);

  const searchProduct = ()=>{
    if(searchByName !== ""){
      fetch(baseURL+`/search?q=${searchByName}`)
      .then(res => res.json())
      .then(({ products }) => setProducts(products))
      .catch(e => console.error("Unable to fetch product", e))
      .finally(() => setIsLoading(false));
    }
  }

  const handleSearch = ()=>{
    searchProduct();
  }

  const toggleFavourite = (product) => {
    setFavourites(prev => {
      const isAlreadyFav = prev.find(p => p.id === product.id);
      if (isAlreadyFav) {
        return prev.filter(p => p.id !== product.id); // remove
      } else {
        return [...prev, product]; // add
      }
    });
  };

  useEffect(() => {
    const savedFavourite = JSON.parse(localStorage.getItem("favourites"))
    if(savedFavourite !== favourites)
      localStorage.setItem("favourites", JSON.stringify(favourites));
  }, [favourites]);

  return (
    <div className={styles.container}>
      <div className={styles.sub_header}>
        <CategoryFilter 
        categories={categories} 
        selectedCategory={selectedCategory} 
        onChange={setSelectedCategory} />

        <SearchBar
          setName={setSearchByName}
          onClick={handleSearch}/>

      </div>
    
      <div className={styles.grid}>
        {/* {Array.isArray(products) && products != [] ? products.map(product => (
          <ProductItem key={product.id} product={product} />
        )) : <p>Loading...</p>} */}
        {isLoading ? <p>Loading...</p> : (
          products.length > 0 ? (
            products.map(product => (
              <ProductItem 
                key={product.id} 
                product={product} 
                isFavourite={favourites.some(p => p.id === product.id)}
                onToggleFavourite={() => toggleFavourite(product)}
              />
            )) 
          ) : (<p>No products found.</p>))
        }
      </div>
    </div>  
  );
}

export {ProductList};