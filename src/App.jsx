import { Link } from 'react-router'

function App() {

  return (
    <div>
      <h1>This is the main page</h1>
      <p>Links follow</p>
      <nav>
        <ul>
          <li>
            <Link to='profile'>Profiles</Link>
          </li>
        </ul>
      </nav>
    </div>
  )
}

export default App