"use client"


export default function error() {
  return (
  <>
  <div className="flex justify-center items-center h-screen">
    <p className='text-2xl text-bold'><i className="fa-solid fa-triangle-exclamation"></i>error while fetching</p>
  </div>
    {/* {error.message}
  {error.name} */}
  </>
  )
}
