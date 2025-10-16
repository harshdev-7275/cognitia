import type { Request, Response } from "express"
import { chatSchema } from "../../zodSchemas/chatSchema"
import { chatCompletionStream } from "../../utils/groq";



const chatController = async (req:Request, res: Response)=>{

   try {
    const { success, data, error} = chatSchema.safeParse(req.body);
    console.log("data", data);

    if(!success){
        return res.status(400).json({
            success: false,
            message: "Invalid request body",
            data: error.issues.map((issue) => issue.message).join(", ")
        });
    }
    console.log(data.prompt);
    
    // Start streaming response
    await chatCompletionStream(data, res);
    
   } catch (error) {
    console.error('Controller error:', error);
    if (!res.headersSent) {
        res.status(500).json({
            success: false,
            message: "Internal server error",
            data: error
        });
    }
   }
   

}


export {
    chatController
}