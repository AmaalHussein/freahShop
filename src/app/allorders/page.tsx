import { getallordersDetails } from "@/api/allordersDetails.api"
import { Root2 } from "@/types/allorders.type"
import Image from "next/image"

export default async function AllordersDetails() {

  const orders: Root2[] = await getallordersDetails()

  if (!orders || orders.length === 0) {
    return (
      <h1 className="text-center my-10 text-gray-500 text-xl">
        No Orders Yet
      </h1>
    )
  }

  // ترتيب من الأحدث للأقدم
  const sortedOrders = orders.sort(
    (a, b) =>
      new Date(b.createdAt).getTime() -
      new Date(a.createdAt).getTime()
  )

  return (
    <>
      <h2 className='my-7 font-semibold text-2xl text-orange-950 text-center'>
        <i className="fa-solid fa-cart-arrow-down"></i> My Orders 
      </h2>

      <div className="container w-[80%] mx-auto mt-12">
        {sortedOrders.map((order) => (
          <div
            key={order._id}
            className="border p-6 mb-8 rounded-xl shadow-lg bg-white border-orange-900"
          >

            <div className="mb-4 border-b pb-4 border-orange-900">
              <p className="text-xl text-orange-950 text-center">
                <i className="fa-solid fa-calendar-days"></i>{" "}
                {new Date(order.createdAt).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </p>

              <p className="font-semibold text-orange-950">
                Order ID: {order._id}
              </p>

              <p className="mt-2">
                <span className="font-medium text-orange-950">
                  Total Price:
                </span>{" "}
                <span className="font-semibold text-orange-900">
                  {order.totalOrderPrice} EGP
                </span>
              </p>

              <p className="mt-1">
                <span className="font-medium text-orange-950">
                  Payment Method:
                </span>{" "}
                <span className="text-orange-900 font-bold">
                  {order.paymentMethodType}
                </span>
              </p>
            </div>

            <div className="space-y-5">
              {order.cartItems.map((item) => (
                <div
                  key={item._id}
                  className="flex items-center gap-4"
                >
                  <Image width={100} height={100}
                    src={item.product.imageCover}
                    alt={item.product.title}
                    className="w-24 h-24 object-cover rounded-lg border"
                  />

                  <div className="flex-1">
                    <p className="font-medium text-lg text-orange-950">
                      {item.product.title}
                    </p>

                    <p className="text-sm text-orange-800">
                      Quantity: {item.count}
                    </p>

                    <p className="text-orange-950 font-semibold">
                      {item.price} EGP
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        ))}
      </div>
    </>
  )
}
