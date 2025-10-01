import UserProfile from  './Components/UserProfile/index.js'
import './App.css';
const userDetails =[
   {
    uniqueNo: 1,
    imageUrl: 'https://assets.ccbp.in/frontend/react-js/esther-howard-img.png',
    name: 'Revanth',
    role: 'Data Analyst',
  },
  {
    uniqueNo: 2,
    imageUrl: 'https://assets.ccbp.in/frontend/react-js/floyd-miles-img.png',
    name: 'Thanya',
    role: 'Data Engineer',
  },
  {
    uniqueNo: 3,
    imageUrl: 'https://assets.ccbp.in/frontend/react-js/jacob-jones-img.png',
    name: 'Daniel',
    role: 'Data Scientist',
  },
]

function App() {
  return (
    <div className="container">
      <h1>Users List</h1> 
      <div>
        {userDetails.map(each => <UserProfile key={each.uniqueNo} userDetails={each} />)}
      </div>
    </div>
  );
}

export default App;
