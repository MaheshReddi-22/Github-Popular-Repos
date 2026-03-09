// Write your code here
import './index.css'

const RepositoryItem = props => {
  const {repositoryDetails} = props
  const {name, imageUrl, starsCount, forksCount, issuesCount} = repositoryDetails

  return (
    <li className="repository-item">
      <img className="repository-image" alt={name} src={imageUrl} />
      <h1 className="repository-name">{name}</h1>
      <div className="stats-container">
        <img
          className="stats-icon"
          alt="stars"
          src="https://assets.ccbp.in/frontend/react-js/stars-count-img.png"
        />
        <p className="stats-text">{starsCount}</p>
      </div>
      <div className="stats-container">
        <img
          className="stats-icon"
          alt="forks"
          src="https://assets.ccbp.in/frontend/react-js/forks-count-img.png"
        />
        <p className="stats-text">{forksCount}</p>
      </div>
      <div className="stats-container">
        <img
          className="stats-icon"
          alt="open issues"
          src="https://assets.ccbp.in/frontend/react-js/issues-count-img.png"
        />
        <p className="stats-text">{issuesCount}</p>
      </div>
    </li>
  )
}
export default RepositoryItem
