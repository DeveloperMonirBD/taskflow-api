import { z } from "zod"

const nameSchema = z.string()

const result = nameSchema.safeParse("Rahim")

console.log(result)
