import React, { createContext, useContext, useEffect, useState } from "react";
import { authApi } from "../api/axiosConfig";

export const GITContext = createContext({});

const GetInTouchContext = ({ children }) => {
  const [gitData, setGitData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [totalPages, setTotalPages] = useState();
  const fetchGit = async () => {
    try {
      const res = await authApi.get(
        `getInTouch/index?page=${currentPage}&limit=${itemsPerPage}`
      );
      console.log({ res });
      if (res?.success) {
        setGitData(res?.data);
        setTotalPages(res?.pagination?.totalPages);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchGit();
  }, []);
  console.log({ gitData });
  const values = {
    gitData,
    setGitData,
    currentPage,
    setCurrentPage,
    itemsPerPage,
    totalPages,
    setItemsPerPage,
  };
  return <GITContext.Provider value={values}>{children}</GITContext.Provider>;
};
export const useGitContext = () => useContext(GITContext);

export default GetInTouchContext;
