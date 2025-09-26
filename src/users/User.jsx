import React from "react";
import { useState, useEffect } from "react";
import Axios from "axios";

import { NavLink, Outlet } from "react-router-dom";

function User() {
  const [user, setUser] = useState([]);

  useEffect(() => {
    Axios.get(`https://jsonplaceholder.typicode.com/users `)
      .then((Response) => {
        setUser(Response.data);
        console.log("data fatched", Response.data);
      })
      .catch((err) => {
        console.log("if not use", err);
      });
  }, []);
  return (
    <>
      <div className="flex text-center mt-10 text-2xl justify-center gap-10 list-none">
        <NavLink>
          <li path to="/Uet">
            Uet
          </li>
        </NavLink>
        <NavLink>
          <li path to="/Depertement">
            Depertement
          </li>
        </NavLink>
        <NavLink>
          <li path to="/Office">
            Office
          </li>
        </NavLink>
      </div>
      <div>
        {" "}
        <Outlet />
      </div>
      <div className="flex text-center justify-center text-2xl mt-3">
        <h1>
          Loading......
        </h1>
      </div>
      <div className="container flex flex-wrap ml-5 gap-4 ">
        {user.map((user) => (
          <div
            key={user.id}
            style={{
              border: "1px solid gray",
              margin: "10px",
              padding: "10px",
              textAlign: "center",
            }}
          >
            <h2>
              {user.id}. {user.name}
            </h2>
            <h3>Email: {user.email}</h3>
            <h3>Website: {user.website}</h3>
          </div>
        ))}
      </div>
    </>
  );
}

export default User;
