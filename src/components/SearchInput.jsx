import styles from './SearchInput.module.css'

function SearchInput({searchValue , setSearchValue}) {
  return (
     <input
                type="text"
                placeholder="جست و جو در ..."
                value={searchValue}
                onChange={(e)=>setSearchValue(e.target.value.toLocaleLowerCase())}
                className={styles.search}
              />
  )
}

export default SearchInput