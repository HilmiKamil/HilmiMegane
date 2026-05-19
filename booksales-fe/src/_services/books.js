import { API } from "../_api"

const authHeader = () => ({
  Authorization: `Bearer ${localStorage.getItem('accessToken')}`
})

// ✅ Public - tidak perlu auth
export const getBooks = async () => {
  try {
    const { data } = await API.get("/books")
    return data.data ?? []
  } catch (error) {
    console.log(error)
    return []
  }
}

// ✅ Public - tidak perlu auth
export const showBook = async (id) => {
  try {
    const { data } = await API.get(`/books/${id}`)
    return data.data
  } catch (error) {
    console.log(error);
    throw error
  }
}

// ✅ Admin - prefix /admin
export const createBook = async (data) => {
  try {
    const response = await API.post("/admin/books", data, {
      headers: authHeader()
    })
    return response.data
  } catch (error) {
    console.log(error);
    throw error
  }
}

// ✅ Admin - prefix /admin
export const updateBook = async (id, data) => {
  try {
    const response = await API.post(
      `/admin/books/${id}?_method=PUT`,
      data,
      {
        headers: {
          ...authHeader(),
          "Content-Type": "multipart/form-data",
        },
      }
    )

    return response.data
  } catch (error) {
    console.log(error)
    throw error
  }
}

// ✅ Admin - prefix /admin
export const deleteBook = async (id) => {
  try {
    await API.delete(`/admin/books/${id}`, {
      headers: authHeader()
    })
  } catch (error) {
    console.log(error)
    throw error
  }
}