import {  Route, Routes } from "react-router-dom";
import Layout from "./Component/Layout";
import About from "./Pages/About";
import Home from "./Pages/Home";
import User from "./users/User";
import UserDetail from "./Pages/UserDetail";
import Uet from "./users/Uet";
import Depertement from "./users/Depertement";
import Office from "./users/Office";

function App() {
  

  return (
    <>
      <Routes>
        <Route path="/" element={<Layout />} />
        <Route path="/Home" element={<Home />} />
        <Route path="/About" element={<About />} />
        <Route path=":id" element={<UserDetail />} />
        <Route path="/user/" element={<User />}>
          <Route path="Uet" element={<Uet />}/>
          <Route path="Depertement" element={<Depertement />}/>
          <Route path="Office" element={<Office />}/>
        </Route>
      </Routes>
      
    </>
  );
}

export default App;
