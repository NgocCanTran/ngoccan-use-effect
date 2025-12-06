import { useState, useEffect } from "react";
import Login from "./component/Login";
import Home from "./component/Home";

function App() {

  const [user, setUser] = useState(null);

  useEffect(() => {
    const storageUser = localStorage.getItem("user");
    if (storageUser) {
      setUser(JSON.parse(storageUser));
    }
  }, []);

 return (
    <div>
      <h1>Practice hook management user login save local storage</h1>
      <ul>
        <li> Save account and password of user in local storage.</li>
        <li> If login successful, save info and if reload, the user don't need login again</li>
        <li> If login fail, not save info and show message error under button login</li>
      </ul>
      <br />
      {!user ? <Login onLogin={setUser} /> : <Home user={user} onLogout={setUser} />}
    </div>
  );
}

export default App;
