import {BsSearch} from 'react-icons/bs'

import './index.css'

const FiltersGroup = props => {
  const renderCategoriesList = () => {
    const {categoryOptions} = props

    return categoryOptions.map(eachCategory => {
      const {updateCategoryId, activeCategoryId} = props

      const isActive = eachCategory.categoryId === activeCategoryId

      const categoryClassName = isActive
        ? 'category-name active-category-name'
        : 'category-name'

      const onClickCategoryItem = () => {
        updateCategoryId(eachCategory.categoryId)
      }

      return (
        <li
          key={eachCategory.categoryId}
          onClick={onClickCategoryItem}
          className="list-item"
        >
          <p className={categoryClassName}>{eachCategory.name}</p>
        </li>
      )
    })
  }

  const renderProductCategories = () => (
    <div>
      <h1>Category</h1>
      <ul>{renderCategoriesList()}</ul>
    </div>
  )

  const renderStarRatingList = () => {
    const {ratingsList} = props

    return ratingsList.map(eachRating => {
      const {activeRatingId, updateRatingId} = props

      const isActive = eachRating.ratingId === activeRatingId

      const starImageClassName = isActive ? 'star-image active' : 'star-image'

      const onClickStarImage = () => {
        updateRatingId(eachRating.ratingId)
      }

      return (
        <li key={eachRating.ratingId} className="list-item">
          <button onClick={onClickStarImage} className="button-content">
            <img
              src={eachRating.imageUrl}
              alt={`rating ${eachRating.ratingId}`}
              className="star-icon"
            />
            <p className={starImageClassName}>&up</p>
          </button>
        </li>
      )
    })
  }

  const renderRatingsFilters = () => (
    <div>
      <h1>Rating</h1>
      <ul>{renderStarRatingList()}</ul>
    </div>
  )

  const onChangeSearchInput = event => {
    const {updateSearchInput} = props
    updateSearchInput(event.target.value)
  }

  const onClickEnterSearch = event => {
    const {getProducts} = props
    if (event.key === 'Enter') {
      getProducts()
    }
  }

  const renderSearchInput = () => {
    const {searchInput} = props

    return (
      <div className="search-bar">
        <input
          type="search"
          className="search-input"
          placeholder="Search"
          value={searchInput}
          onChange={onChangeSearchInput}
          onKeyDown={onClickEnterSearch}
        />
        <BsSearch className="search-icon" />
      </div>
    )
  }

  const {clearFilters} = props

  return (
    <div className="filter-list">
      {renderSearchInput()}
      {renderProductCategories()}
      {renderRatingsFilters()}
      <button
        type="button"
        className="clear-filters-btn"
        onClick={clearFilters}
      >
        Clear Filters
      </button>
    </div>
  )
}

export default FiltersGroup
