


import SingleCategories from '../_components/SingleCategories/SingleCategories'
import { getAllCategories } from '@/api/allCategories.api'
import { Category } from '@/types/category.type';

export default async function Categories() {
  const data=await getAllCategories()
  return (
    <>
      <div className="container w-[80%] mx-auto">
        <div className="flex flex-wrap">
          {data.map((prod:Category) => {
            return <SingleCategories product={prod}  key={prod._id} />
   
          })}
        </div>
      </div>


    </>
  )
}
