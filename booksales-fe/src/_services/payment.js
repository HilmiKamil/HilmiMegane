import { API } from "../_api";

/**
 * Minta Snap Token dari backend Laravel
 * @param {number} book_id
 * @param {number} quantity
 * @returns {{ snap_token, order_number, total_amount }}
 */
export const getSnapToken = async ({ book_id, quantity }) => {
  try {
    const { data } = await API.post(
      "/customer/payment/token",   // ← tambah /customer
      { book_id, quantity },
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
        },
      }
    );
    return data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};
