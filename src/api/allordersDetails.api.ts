import { getMyUserId } from "./getUserId"

export async function getallordersDetails() {

  const userId = await getMyUserId()

  if (!userId) return []

  const res = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/user/${userId}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
    cache: "no-store"
  })

  if (!res.ok) {
    console.error("Orders API Error:", res.status)
    return []
  }

  const data = await res.json()
  return data
}
