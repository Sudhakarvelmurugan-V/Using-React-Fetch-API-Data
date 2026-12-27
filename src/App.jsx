import React, {useEffect, useState} from 'react'
import "./App.css"
import Card from './components/card/Card'

const App = () => {

  const [users, setUsers] = useState([])
  const [Loading, SetLoading] = useState(false);

  useEffect (() => {
    async function fetchUser() {
      try {
        SetLoading(true);
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        const users = await response.json();

        setUsers(users);
      }

      catch (error) {
      console.log(error);

      }

      finally {
        SetLoading(false);
      }
  }
  fetchUser();
  }, [])

  if (Loading) return <p className='loader'>Loading...</p>

  return (
    <>
     <h1>User List</h1>
     <div className="container">

      {
        users.map((user) => (
          <Card key={user.id} user={user} />
        ))
      }
     </div>
    </>
  )
}

export default App