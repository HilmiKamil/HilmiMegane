import { API } from "../_api"

// ✅ Definisikan authHeader di sini
const authHeader = () => ({
  Authorization: `Bearer ${localStorage.getItem('accessToken')}`
})

// ✅ Public - tanpa auth, tanpa prefix admin
export const getGenres = async () => {
  const { data } = await API.get("/genres")
  return data.data
}

// ✅ Public - tanpa auth, tanpa prefix admin
export const showGenre = async (id) => {
  try {
    const { data } = await API.get(`/genres/${id}`)
    return data.data
  } catch (error) {
    console.log(error);
    throw error
  }
}

// ✅ Admin - pakai prefix /admin
export const createGenre = async (data) => {
  try {
    const response = await API.post("/admin/genres", data, {
      headers: authHeader()
    })
    return response.data
  } catch (error) {
    console.log(error);
    throw error
  }
}

// ✅ Admin - pakai prefix /admin
export const updateGenre = async (id, data) => {
  try {
    const response = await API.post(`/admin/genres/${id}`, data, {
      headers: authHeader()
    })
    return response.data
  } catch (error) {
    console.log(error);
    throw error
  }
}

// ✅ Admin - pakai prefix /admin
export const deleteGenre = async (id) => {
  try {
    await API.delete(`/admin/genres/${id}`, {
      headers: authHeader()
    })
  } catch (error) {
    console.log(error)
    throw error
  }
}