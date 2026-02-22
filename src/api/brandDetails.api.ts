export async function getBrandDetails(id: string) {
  try {
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/brands/${id}`, {
      cache: "no-store",
    })
    if (!res.ok) throw new Error("Failed to fetch brand details")
    const { data } = await res.json()
    return data
  } catch (error) {
    console.error("Server Error fetching brand details:", error)
    return null
  }
}
