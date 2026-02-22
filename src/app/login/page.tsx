"use client"
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Controller, useForm } from 'react-hook-form'
import { Button } from "@/components/ui/button"
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import { loginSchema, loginSchemaType } from '@/schema/login.schema'
import{signIn} from "next-auth/react"

export default function Login() {


  //  useform
  const form = useForm<loginSchemaType>({
    defaultValues: {
      
      email: "",
      password: ""
    },
    resolver: zodResolver(loginSchema)
  })

  const { handleSubmit } = form

  // // call api signup
 async function handleLogin(values: loginSchemaType) {

const res = await signIn("credentials",{
  email:values.email,
  password:values.password,
  redirect:false,
  callbackUrl:"/"
})
if(res?.ok){
  toast.success("your logged successfully", {
        duration: 3000,
        position: "top-center"})
        window.location.href="/"
}else{
toast.error(res?.error, {
        duration: 3000,
        position: "top-center"
      })
}


  }



  return (
    <>
      {/* form */}
      <div className="w-[50%] mx-auto my-5">
        <h2 className='text-2xl font-semibold text-center'>Login Now !</h2>
        <form onSubmit={handleSubmit(handleLogin)} className='text-orange-950'>

        

          {/* email */}
          <FieldGroup className='my-2'>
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

          <Button className="bg-orange-950 cursor-pointer hover:bg-orange-950 w-full my-4" type='submit'>Login</Button>
        </form>

      </div>
    </>
  )
}
