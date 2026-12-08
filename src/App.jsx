import UserContext from "./UserContext"
import Profile from "./Profile"

function App() {
  const user="Rahul";
  return (
    
    <UserContext.Provider value={user}>
      <Profile />
    </UserContext.Provider>
  )
}

export default App
