import { API } from "../_api";

const authHeader = () => ({
  Authorization: `Bearer ${localStorage.getItem('accessToken')}`
})

// ✅ Admin - prefix /admin
export const getTransactions = async () => {
  try {
    const { data } = await API.get("/admin/transactions", {
      headers: authHeader()
    })
    return data.data ?? []
  } catch (error) {
    console.log(error)
    return []
  }
}

// ✅ Customer - prefix /customer
export const createTransaction = async (data) => {
  try {
    const response = await API.post("/customer/books/history", data, {
      headers: authHeader()
    })
    return response.data
  } catch (error) {
    console.log(error);
    throw error
  }
}

// ✅ Customer - prefix /customer
export const getMyTransaction = async () => {
  try {
    const { data } = await API.get("/customer/books/history", {
      headers: authHeader()
    })
    return data.data ?? []
  } catch (error) {
    console.log(error)
    return []
  }
}