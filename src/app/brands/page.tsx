
import SingleBrand from "../_components/SingleBrand/SingleBrand"
import { getAllBrands } from "@/api/allBrand.api"
import { Brand } from "@/types/brand.type"

export default async function Brands() {
  const data: Brand[] = await getAllBrands()

  return (
    <div className="container w-[80%] mx-auto my-6">
     
      <div className="flex flex-wrap gap-4">
        {data.map((brand: Brand) => (
          <SingleBrand brand={brand} key={brand._id} />
        ))}
      </div>
    </div>
  )
}
