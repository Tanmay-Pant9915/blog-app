import { ConnnectDB } from "@/lib/config/db";
import emailModel from "@/lib/models/emailmodel";
import { NextResponse } from "next/server";


export async function POST(request) {
  try {
    await ConnnectDB(); 

    const formData = await request.formData();
    const email = formData.get("email");

    if (!email) {
      return NextResponse.json(
        { success: false, msg: "Email is required" },
        { status: 400 }
      );
    }

    await emailModel.create({ email });

    return NextResponse.json({
      success: true,
      msg: "Email Subscribed",
    });
  } catch (error) {
    if (error.code === 11000) {
      return NextResponse.json(
        { success: false, msg: "Email already subscribed" },
        { status: 409 }
      );
    }

    console.error("POST /api/email error:", error);
    return NextResponse.json(
      { success: false, msg: "Server error" },
      { status: 500 }
    );
  }
}


export async function GET() {
  try {
    await ConnnectDB(); 

    const emails = await emailModel.find().sort({ date: -1 });

    return NextResponse.json({
      success: true,
      emails,
    });
  } catch (error) {
    console.error("GET /api/email error:", error);
    return NextResponse.json(
      { success: false, msg: error.message },
      { status: 500 }
    );
  }
}


export async function DELETE(request) {
  try {
    await ConnnectDB(); 

    const emailId = request.nextUrl.searchParams.get("id");

    if (!emailId) {
      return NextResponse.json(
        { success: false, msg: "Email ID missing" },
        { status: 400 }
      );
    }

    await emailModel.findByIdAndDelete(emailId);

    return NextResponse.json({
      success: true,
      msg: "Email deleted successfully",
    });
  } catch (error) {
    console.error("DELETE /api/email error:", error);
    return NextResponse.json(
      { success: false, msg: error.message },
      { status: 500 }
    );
  }
}
