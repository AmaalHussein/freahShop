
import Link from "next/link"
import { Brand } from "@/types/brand.type"
import Image from "next/image"

interface Props {
  brand: Brand
}

export default function SingleBrand({ brand }: Props) {
  return (
    <div className="border p-4 rounded-md w-48 hover:shadow-lg transition border-orange-950 shadow-lg">
      <Link href={`/brands/${brand._id}`}>
        <Image width={100} height={100}
          src={ brand.image}
          alt={brand.name}
          className=" object-cover mb-2 rounded"
        />
        <h3 className="text-lg font-semibold text-orange-950 text-center">{brand.name}</h3>
      </Link>
    </div>
  )
}
