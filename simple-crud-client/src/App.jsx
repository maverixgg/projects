import './App.css'
import Users from './Components/Users'


const usersPromise = fetch('http://localhost:3000/user').then(res => res.json())

function App() {

  return (
    <>
      
      <h1>Simple CRUD App</h1>
      <Users usersPromise={usersPromise}></Users>
      
    </>
  )
}

export default App
