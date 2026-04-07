
import connectDB from "@/app/lib/db";
import servercatchError from "@/app/lib/server-catch-error";
import ProductModel from "@/app/models/products.model";
import { writeFile } from "fs";
import { NextRequest, NextResponse as res } from "next/server";
import fs from "fs";
import path from "path";
import { title } from 'process';
import IdInterface from "@/interface/idInterface";
const folder = path.join(process.cwd(), "public", "images");


export const POST = async (req: NextRequest) => {
    try {
        await connectDB();
            console.log(process.env.MONGODB_URL);
            const body = await req.formData()
            const file= body.get("Image")as File | null  
            console.log("TYPE:", typeof file)
console.log("INSTANCE:", file)
console.log("IS FILE:", file instanceof File)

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
                  productDescription: body.get("productDescription"), 
                  title: body.get("productName"),
                  quantity: body.get("quantity"),
                  price: body.get("productPrice"),
                 discount: body.get("discount"),
                  image:`uploads/${fileName}`,

              }

              const product= await ProductModel.create(payload);
              return res.json(product);                                                 

    } catch (error) {
        console.log(error);
        return servercatchError(error);
        
    }

}


export const GET = async (req: NextRequest) => {
  try {
    await connectDB();

    const { searchParams } = new URL(req.url);

    const page = Number(searchParams.get("page")) || 1;
    const limit = Number(searchParams.get("limit")) || 10;
    const search = searchParams.get("search") || "";

    const skip = (page - 1) * limit;

    // 🔍 Search condition
    let query: any = {};
    if (search) {
      query.title = { $regex: search, $options: "i" };
    }

    // ✅ Total count (with search applied)
    const total = await ProductModel.countDocuments(query);

    // ✅ Fetch paginated data
    const products = await ProductModel.find(query)
      .skip(skip)   // ✅ FIXED
      .limit(limit);

    return res.json(
      {
        success: true,
        message: "Products fetched successfully",
        total,
        page,
        totalPages: Math.ceil(total / limit),
        products,
      },
      { status: 200 }
    );

  } catch (error) {
    return servercatchError(error);
  }
};
