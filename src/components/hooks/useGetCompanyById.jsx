import axios from "axios";
import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setSingleCompany } from "../../redux/companySlice"
import { COMPANY_API_END_POINT } from '../utils/constant'

const useGetCompanyById = (compnayId) => {
  const dispatch = useDispatch();
  useEffect(() => {
    const fetchSingleCompany = async () => {
      try {
        const res = await axios.get(`${COMPANY_API_END_POINT}/get/${compnayId}`, {
          withCredentials: true,
        });
        if (res.data.success) {
          dispatch(setSingleCompany(res.data.company));
        }
      } catch (error) {
        console.log(error.message);
      }
    };
    fetchSingleCompany();
  }, [compnayId, dispatch]);
};

export default useGetCompanyById;
