import z from "zod"
import { loginSchema } from "../auth.validation"


// export interface LoginDTO {
//     email: string,
//     password: string,
// }

export type LoginDTO = z.infer<typeof loginSchema.body>