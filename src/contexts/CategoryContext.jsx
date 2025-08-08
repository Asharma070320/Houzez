import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import { authApi } from "../api/axiosConfig";

export const UserCategoryContext = createContext({});

const CategoryContext = ({ children }) => {
  const [data, setData] = useState([]);
  const completeData = {
    data,
    setData,
  };
  //   --------- calling category api -----------

  const categoryApi = async () => {
    try {
      const response = await authApi.get(`category/index`);
      console.log(response.data);
      setData(response.data)
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    categoryApi();
  }, []);

  return (
    <UserCategoryContext.Provider value={completeData}>
      {children}
    </UserCategoryContext.Provider>
  );
};

export const GetCtx = () => {
  const ctx = useContext(UserCategoryContext);
  return ctx;
};

export default CategoryContext;
