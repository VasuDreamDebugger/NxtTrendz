// Write your code here

const SimilarProductItem = props => {
  const {eachItem} = props
  const {id, imageUrl, price, title, rating, brand} = eachItem
  console.log(eachItem)
  return (
    <li style={{listStyle: 'none', width: '200px'}}>
      <img
        src={imageUrl}
        alt={`similar product ${title}`}
        style={{height: '200px', width: '120px'}}
      />
      <p>{title}</p>
      <p>by {brand}</p>
      <div>
        <span>Rs {price}/-</span>
        <span>
          {rating}{' '}
          <img
            src="https://assets.ccbp.in/frontend/react-js/star-img.png"
            alt="star"
          />
        </span>
      </div>
    </li>
  )
}

export default SimilarProductItem
