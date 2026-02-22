"use client"
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Controller, useForm } from 'react-hook-form'
import { Button } from "@/components/ui/button"
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import{ signOut} from "next-auth/react"
import { changePasswordSchema, ChangePasswordSchemaType } from '@/schema/changePassword.schema'
import { ChangePassword } from '@/changePasswordAction/changePassword.action'

export default function Login() {


  //  useform
  const form = useForm<ChangePasswordSchemaType>({
    defaultValues: {
      
     currentPassword:"",
      password: "",
      rePassword:""
    },
    resolver: zodResolver(changePasswordSchema)
  })

  const { handleSubmit } = form

  // // call api changepassword
 async function handleChangePassword(values: ChangePasswordSchemaType) {


const res = await ChangePassword(values);
console.log(res)

if (res.message === "success") {
  toast.success(res.message || "Your password changed successfully", {
    duration: 3000,
    position: "top-center",
  });
  signOut({ callbackUrl: "/login" });
} else {
  toast.error(res?.message || "Something went wrong", {
    duration: 3000,
    position: "top-center",
  });
}



  }



  return (
    <>
      {/* form */}
      <div className="w-[50%] mx-auto my-5">
        <h2 className='text-2xl font-semibold text-center my-2'>changePassword Now !</h2>
        <form onSubmit={handleSubmit(handleChangePassword)} className='text-orange-950'>

        

          {/* currentPassword */}
          <FieldGroup>
            <Controller
              name="currentPassword"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel >CurrentPassword :</FieldLabel>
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

          {/* password */}
          <FieldGroup className='my-2'>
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

 {/* rePassword */}
          <FieldGroup className='mb-2'>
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

          <Button className="bg-orange-950 w-full my-4  hover:bg-orange-950 cursor-pointer" type='submit'>chenge password</Button>
        </form>

      </div>
    </>
  )
}
