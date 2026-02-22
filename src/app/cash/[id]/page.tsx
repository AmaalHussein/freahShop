"use client"
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Controller, useForm } from 'react-hook-form'
import { Button } from "@/components/ui/button"
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import { useParams, useRouter } from 'next/navigation'
import { checkoutSchema, checkoutSchemaType } from '@/schema/checkout.schema'
import { cashPyment } from '@/cashAction/cash.action'
import { removeCart } from '@/CartActions/removeCart.actionAll'
import { useContext } from 'react'
import { CartContext } from '@/context/CartContext'

export default function Cash() {
  const { id }: { id: string } = useParams()
  const router = useRouter()
  const { setNumberOfItems } = useContext(CartContext)! // تحديث عدد المنتجات

  // useForm
  const form = useForm<checkoutSchemaType>({
    defaultValues: {
      details: "",
      phone: "",
      city: ""
    },
    resolver: zodResolver(checkoutSchema)
  })

  const { handleSubmit } = form

  // // call api cash payment
  async function handleCash(values: checkoutSchemaType) {
    const res = await cashPyment(id, values)

    if (res.status === "success") {
      // مسح الكارت بعد الدفع
      await removeCart()
      setNumberOfItems(0)

      toast.success("Payment successful, cart cleared", {
        duration: 3000,
        position: "top-center",
      })

      router.push("/allorders")
    } else {
      toast.error("Payment failed, try again", {
        duration: 3000,
        position: "top-center",
      })
    }
  }

  return (
    <div className="w-[50%] mx-auto my-5">
      <h2 className='text-2xl font-semibold text-center my-2'>Checkout Now !</h2>
      <form onSubmit={handleSubmit(handleCash)} className='text-orange-950'>

        {/* details */}
        <FieldGroup>
          <Controller
            name="details"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel>Details <i className="fa-solid fa-circle-info"></i> :</FieldLabel>
                <Input
                className='border-orange-950 shadow-lg'
                  aria-invalid={fieldState.invalid}
                  autoComplete="on"
                  type='text'
                  {...field}
                />
                {fieldState.invalid && fieldState.isTouched && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </FieldGroup>

        {/* phone */}
        <FieldGroup className='my-3'>
          <Controller
            name="phone"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel>Phone <i className="fa-solid fa-phone"></i> :</FieldLabel>
                <Input
                className='border-orange-950 shadow-lg'
                  aria-invalid={fieldState.invalid}
                  autoComplete="on"
                  type='tel'
                  {...field}
                />
                {fieldState.invalid && fieldState.isTouched && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </FieldGroup>

        {/* city */}
        <FieldGroup>
          <Controller
            name="city"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel>City <i className="fa-solid fa-building-user"></i> :</FieldLabel>
                <Input
                className='border-orange-950 shadow-lg'
                  aria-invalid={fieldState.invalid}
                  autoComplete="on"
                  type='text'
                  {...field}
                />
                {fieldState.invalid && fieldState.isTouched && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </FieldGroup>

        <Button className="bg-orange-950 hover:bg-orange-950 cursor-pointer w-full my-4" type='submit'>Pay now <i className="fa-solid fa-coins"></i></Button>
      </form>
    </div>
  )
}
