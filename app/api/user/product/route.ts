
import connectDB from "@/app/lib/db";
import servercatchError from "@/app/lib/server-catch-error";
import ProductModel from "@/app/models/products.model";
import { writeFile } from "fs";
import { NextRequest, NextResponse as res } from "next/server";
import fs from "fs";
import path from "path";
import { title } from 'process';
const folder = path.join(process.cwd(), "public", "images");


export const POST = async (req: NextRequest) => {
    try {
        await connectDB();
            console.log(process.env.MONGODB_URL);
            const body = await req.formData()
            const file= body.get("Image")as File | null  

            if(!file){
                return res.json({message:"Image is required"},{status:400});
            }
             const bytes = await file.arrayBuffer();
             const buffer = Buffer.from(bytes);
            //  const root = process.cwd(); // cwd means root folder
            //  const folder = path.join(root, "public", "uploads"); //publick k andr backend khud uploads name ka folder create karega jisme photos upload krega
    
            //  const fileName = Date.now() + "-" + file.name;
            //  const filePath = path.join(folder, fileName);

            //   fs.writeFileSync(filePath, buffer);
            const uploadDir = path.join(process.cwd(), "public/uploads");

        if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
    }

            const fileName = Date.now() + "-" + file.name;
            const filePath = path.join(uploadDir, fileName);
            fs.writeFileSync(filePath, buffer); // yhi pe write operation perform kar rhe h i.e upload photos
              const payload = {
                  productName: body.get("productName"),
                  productDescription: body.get("productDescription"), 
                  productPrice: body.get("productPrice"),
                 discount: body.get("discount"),
                  Image:`uploads/${fileName}`,

              }

              const product= await ProductModel.create(payload);
              return res.json(product);                                                 

    } catch (error) {
        return servercatchError(error);
        
    }

}
export const GET = async (req: NextRequest) => {
    try {
        await connectDB();
        const products = await ProductModel.find();
      return res.json({
      success: true,
      message: "Products fetched successfully",
     products
    },{status:200});
    } catch (error) {
        return servercatchError(error);
        
    }
}