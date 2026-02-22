"use client"
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Controller, useForm } from 'react-hook-form'
import { Button } from "@/components/ui/button"
import { zodResolver } from '@hookform/resolvers/zod'
import { useParams, useRouter } from 'next/navigation'
import { checkoutSchema, checkoutSchemaType } from '@/schema/checkout.schema'
import { checkPyment } from '@/checkoutAction/checkout.action'


export default function Checkout() {
const {id}:{id:string}= useParams()

  const router = useRouter()

  //  useform
  const form = useForm<checkoutSchemaType>({
    defaultValues: {
      
      details: "",
      phone: "",
      city:""
    },
    resolver: zodResolver(checkoutSchema)
  })

  const { handleSubmit } = form

  // // call api signup
 async function handleCheckout(values: checkoutSchemaType) {
 const res =await  checkPyment(id,values)
//  يودينا موقع الدفع بالفيزا
if(res.status=="success"){
  router.push(res.session.url)
}

  }



  return (
    <>
      {/* form */}
      <div className="w-[50%] mx-auto my-5">
        <h2 className='text-2xl font-semibold text-center my-2'>Chechout Now !</h2>
        <form onSubmit={handleSubmit(handleCheckout)} className='text-orange-950'>

        

          {/* details */}
          <FieldGroup >
            <Controller
              name="details"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel >Details <i className="fa-solid fa-circle-info"></i> :</FieldLabel>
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
                  <FieldLabel >Phone <i className="fa-solid fa-phone"></i> :</FieldLabel>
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
                  <FieldLabel >City <i className="fa-solid fa-building-user"></i> :</FieldLabel>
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

          <Button className="bg-orange-950 w-full my-4 hover:bg-orange-950 cursor-pointer" type='submit'>Pay now <i className="fa-brands fa-cc-visa"></i></Button>
        </form>

      </div>
    </>
  )
}
