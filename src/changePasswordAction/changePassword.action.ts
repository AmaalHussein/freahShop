"use server";
import { ChangePasswordSchemaType } from "@/schema/changePassword.schema";

import { getMyToken } from "@/utilities/getMyToken";

export async function ChangePassword(values: ChangePasswordSchemaType) {
    const token = await getMyToken();
    // const url = process.env.NEXTAUTH_URL;
    if (!token) throw new Error("you must be logged in");

    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/users/changeMyPassword`, {
        method: "PUT",
        headers: {
            token,
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            currentPassword: values.currentPassword,
            password: values.password,
            rePassword: values.rePassword
        })
    });

    const payload = await res.json();
    return payload;
    

}
