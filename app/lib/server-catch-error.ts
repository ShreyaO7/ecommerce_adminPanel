import { NextResponse } from "next/server";
import MessageInterface from "@/interface/message.interface";



const servercatchError = (err: unknown, status: number = 500) => {
  if (err instanceof Error) {
    return NextResponse.json(
      { message: err.message },
      { status }
    );
  }

  return NextResponse.json(
    { message: "Internal Server Error" },
    { status }
  );
};

export default servercatchError;
