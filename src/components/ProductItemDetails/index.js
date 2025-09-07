// Write your code here
import {Component} from 'react'
import Cookies from 'js-cookie'
import {Link} from 'react-router-dom'
import {BsPlusSquare, BsDashSquare} from 'react-icons/bs'
import Loader from 'react-loader-spinner'
import SimilarProductItem from '../SimilarProductItem'
import Header from '../Header'

const DetailsStatusConstants = {
  inProgress: 'Loading',
  success: 'Success',
  failed: 'Failed',
}

class ProductItemDetails extends Component {
  state = {
    status: DetailsStatusConstants.isLoading,
    productDetails: [],
    noOfproductsInCart: 1,
  }

  componentDidMount() {
    this.getProductDetails()
  }

  onDecrement = () => {
    const {noOfproductsInCart} = this.state
    if (noOfproductsInCart >= 1) {
      this.setState(prev => ({
        noOfproductsInCart: prev.noOfproductsInCart - 1,
      }))
    }
  }

  onIncrement = () => {
    this.setState(prev => ({
      noOfproductsInCart: prev.noOfproductsInCart + 1,
    }))
  }

  getProductDetails = async () => {
    this.setState({
      status: DetailsStatusConstants.inProgress,
    })
    const {history} = this.props
    const {location} = history
    const {pathname} = location

    const jwtToken = Cookies.get('jwt_token')

    const url = `https://apis.ccbp.in${pathname}`
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }

    const response = await fetch(url, options)
    if (response.ok === true) {
      const fetchedData = await response.json()
      this.setState({
        productDetails: fetchedData,
        status: DetailsStatusConstants.success,
      })
    } else {
      this.setState({
        status: DetailsStatusConstants.failed,
      })
    }
  }

  renderProductDetails = () => {
    const {noOfproductsInCart} = this.state
    const {productDetails} = this.state
    const {
      availability,
      brand,
      title,
      description,
      price,
      image_url,
      rating,
      total_reviews,
      similar_products,
    } = productDetails

    const similarProducts = similar_products.map(each => ({
      id: each.id,
      imageUrl: each.image_url,
      availability: each.availability,
      brand: each.brand,
      price: each.price,
      rating: each.rating,
      style: each.style,
      title: each.title,
      totalReviews: each.total_reviews,
    }))

    return (
      <div>
        <div className="d-flex justify-content-center gap-3">
          <div>
            <img
              src={image_url}
              alt="product Details"
              style={{height: '400px', width: '300px'}}
            />
          </div>

          <div className="flex-wrap">
            <h1>{title}</h1>
            <p>Rs{price}/-</p>
            <div className="d-flex">
              <p className="bg-primary">
                {rating}
                <img
                  src="https://assets.ccbp.in/frontend/react-js/star-img.png"
                  alt="star"
                />
              </p>
              <p>{total_reviews}Reviews</p>
            </div>
            <p style={{maxWidth: '400px'}}>{description}</p>
            <p>Available: {availability}</p>
            <p>Brand: {brand}</p>
            <hr className="border border-info border-3" />
            <div>
              <BsDashSquare onClick={this.onDecrement} data-testid="minus" />
              <span> {noOfproductsInCart} </span>
              <BsPlusSquare onClick={this.onIncrement} data-testid="plus" />
              <button type="button" className="btn btn-primary">
                ADD TO CART
              </button>
            </div>
          </div>
        </div>
        <div>
          <ul className="d-flex flex-wrap" style={{listStyle: 'none'}}>
            {similarProducts.map(eachItem => (
              <SimilarProductItem eachItem={eachItem} key={eachItem.id} />
            ))}
          </ul>
        </div>
      </div>
    )
  }

  renderSimilarProducts = () => {}

  renderFailureView = () => (
    <div className="d-flex flex-column justify-content-center align-items-center">
      <img
        src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-error-view-img.png"
        alt="error view"
        style={{heigth: '400px'}}
      />
      <h1>Product Not Found</h1>
      <Link to="/products">
        <button>Continue Shopping</button>
      </Link>
    </div>
  )

  renderLoading = () => (
    <div
      data-testid="loader"
      className="d-flex justify-content-center align-items-center"
    >
      <Loader type="ThreeDots" color="green" height={80} width={80} />
    </div>
  )

  renderDetails = () => {
    const {status} = this.state
    switch (status) {
      case 'Loading':
        return this.renderLoading()
      case 'Success':
        return this.renderProductDetails()
      case 'Failed':
        return this.renderFailureView()
      default:
        return null
    }
  }

  render() {
    return (
      <div>
        <Header />
        {this.renderDetails()}
      </div>
    )
  }
}

export default ProductItemDetails
