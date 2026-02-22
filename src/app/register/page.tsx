"use client"
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Controller, useForm } from 'react-hook-form'
import { Button } from "@/components/ui/button"
import { registerSchema, registerSchemaType } from '@/schema/register.schema'
import { zodResolver } from '@hookform/resolvers/zod'
import axios from 'axios'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'


export default function Register() {
  const router = useRouter()

  //  useform
  const form = useForm<registerSchemaType>({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: ""
    },
    resolver: zodResolver(registerSchema)
  })

  const { handleSubmit } = form

  // call api signup
  function handleRegister(values: registerSchemaType) {
    axios.post("https://ecommerce.routemisr.com/api/v1/auth/signup", values).then((res) => {
      console.log(res);
      if (res.data.message == "success") {
        toast.success("your register successfully", {
          duration: 3000,
          position: "top-center"
        })
        router.push("/login")
      }
    }).catch((err) => {

      toast.error(err.response.data.message, {
        duration: 3000,
        position: "top-center"
      })
    })
  }



  return (
    <>
      {/* form */}
      <div className="w-[50%] mx-auto my-5">
        <h2 className='text-2xl font-semibold text-center'>Register Now !</h2>
        <form onSubmit={handleSubmit(handleRegister)} className='text-orange-950'>

          {/* name */}
          <FieldGroup>
            <Controller
              name="name"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel >Name :</FieldLabel>
                  <Input
className='border-orange-950 shadow-lg'
                    aria-invalid={fieldState.invalid}
                    autoComplete="off"
                    type='text'
                    {...field}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>

          {/* email */}
          <FieldGroup>
            <Controller
              name="email"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel >Email :</FieldLabel>
                  <Input
className='border-orange-950 shadow-lg'
                    aria-invalid={fieldState.invalid}
                    autoComplete="off"
                    type='email'
                    {...field}
                  />
                  {fieldState.invalid && fieldState.isTouched && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>

          {/* password */}
          <FieldGroup>
            <Controller
              name="password"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel >Password :</FieldLabel>
                  <Input
className='border-orange-950 shadow-lg'
                    aria-invalid={fieldState.invalid}
                    autoComplete="off"
                    type='password'
                    {...field}
                  />
                  {fieldState.invalid && fieldState.isTouched && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>

          {/* repassword */}
          <FieldGroup>
            <Controller
              name="rePassword"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel >RePassword :</FieldLabel>
                  <Input
className='border-orange-950 shadow-lg'
                    aria-invalid={fieldState.invalid}
                    autoComplete="off"
                    type='password'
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
          <FieldGroup>
            <Controller
              name="phone"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel >Phone :</FieldLabel>
                  <Input
className='border-orange-950 shadow-lg'
                    aria-invalid={fieldState.invalid}
                    autoComplete="off"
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

          <Button className="bg-orange-950 w-full my-4 cursor-pointer hover:bg-orange-950" type='submit'>Register</Button>
        </form>

      </div>
    </>
  )
}
