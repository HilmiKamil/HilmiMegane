import { API } from "../_api"

const authHeader = () => ({
  Authorization: `Bearer ${localStorage.getItem('accessToken')}`
})

export const getUsers = async () => {
  try {
    const { data } = await API.get("/admin/users", {
      headers: authHeader()
    })
    return data.data ?? []
  } catch (error) {
    console.log(error)
    return []
  }
}