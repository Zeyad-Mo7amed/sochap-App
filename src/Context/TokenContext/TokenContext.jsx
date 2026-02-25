import axios from "axios";
import React, { createContext, useEffect, useState } from "react";
import { BaseUrl } from "../../env/env.envieronment";

export const tokenContext = createContext();

export default function TokenContextProvider({ children }) {
  let [userToken, setToken] = useState(() => {
    return localStorage.getItem("token");
  });
  let [userData,setUserData] = useState(null)

  useEffect(() => {

    if (userToken !== null) {
      axios.get(`${BaseUrl}/users/profile-data`, {
        headers: {
          Authorization: `Bearer ${userToken}`,
        },
      }).then((res) => {
        setUserData(res.data.data.user);
      });
    }
  }, []);
  return (
    <tokenContext.Provider value={{ userToken, setToken, userData }}>
      {children}
    </tokenContext.Provider>
  );
}
