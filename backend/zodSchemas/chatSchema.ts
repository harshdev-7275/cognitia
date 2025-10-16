import {z} from "zod";

export const chatSchema = z.object({
    userId: z.uuid(),
    prompt: z.string().min(1).max(1000),
})