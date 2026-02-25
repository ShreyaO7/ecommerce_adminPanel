import servercatchError from "@/app/lib/server-catch-error";
import mongoose from "mongoose";    
import { NextRequest, NextResponse as res } from "next/server";
export const POST = (req: NextRequest) => {
    try {
        
    } catch (err) {
       return res.json(servercatchError(err)); //return res.json(catchError(err)); 
    }
}