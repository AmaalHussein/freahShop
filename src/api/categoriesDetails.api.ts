export async function getCategoryiesDetails(id: string) {
  try {
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/products?category[in]=${id}`, {
      cache: "no-store",
    })
    if (!res.ok) throw new Error("Failed to fetch Categoryies details")
    const { data } = await res.json()
    return data
  } catch (error) {
    console.error("Server Error fetching Categoryies details:", error)
    return null
  }
}
