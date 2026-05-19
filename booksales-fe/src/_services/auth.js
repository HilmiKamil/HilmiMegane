import { API } from "../_api";
import { useJwt } from "react-jwt";

export const login = async ({ email, password }) => {
  try {
    const { data } = await API.post('/auth/login', { email, password }) // ← tambah /auth
    return data
  } catch (error) {
    console.log(error);
    throw error
  }
}

export const logout = async ({ token }) => {
  try {
    const { data } = await API.post('/auth/logout', { token }, {  // ← tambah /auth
      headers: {
        Authorization: `Bearer ${localStorage.getItem('accessToken')}`
      }
    })
    localStorage.removeItem('accessToken');
    localStorage.removeItem('userInfo');
    return data
  } catch (error) {
    console.log(error);
    throw error
  }
}

export const register = async ({ name, email, password }) => {
  try {
    const { data } = await API.post("/auth/register", { name, email, password }); // ← tambah /auth
    return data
  } catch (error) {
    console.log(error);
    throw error;
  }
}

export const useDecodeToken = (token) => {
  const { decodedToken, isExpired } = useJwt(token);
  try {
    if (isExpired) {
      return { success: false, message: "Token Expired", data: null }
    }
    return { success: true, message: "Token Valid", data: decodedToken }
  } catch (error) {
    return { success: false, message: error.message, data: null }
  }
}