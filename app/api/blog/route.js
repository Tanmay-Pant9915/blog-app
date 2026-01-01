import { ConnnectDB } from "@/lib/config/db";
import blogmodel from "@/lib/models/blogmodel";
import { writeFile } from "fs/promises";
import { NextResponse } from "next/server";
const fs = require('fs')


export async function GET(request) {
  try {
    await ConnnectDB();

    const blogId = request.nextUrl.searchParams.get("id");

    if (blogId) {
      const blog = await blogmodel.findById(blogId);
      return NextResponse.json({ success: true, blog });
    } else {
      const blogs = await blogmodel.find({}).sort({ date: -1 });
      return NextResponse.json({ success: true, blogs });
    }

  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}


export async function POST(request) {
  try {
    await ConnnectDB();

    const formData = await request.formData();
    const timestamp = Date.now();

    const image = formData.get("image");
    if (!image) {
      return NextResponse.json(
        { success: false, msg: "Image not found" },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await image.arrayBuffer());
    const path = `./public/${timestamp}_${image.name}`;
    await writeFile(path, buffer);

    const blogData = {
      title: formData.get("title"),
      description: formData.get("description"),
      category: formData.get("category"),
      author: formData.get("author"),
      image: `/${timestamp}_${image.name}`,
      authorImg: formData.get("authorImg"),
    };

    await blogmodel.create(blogData);

    return NextResponse.json({
      success: true,
      msg: "blog added",
    });

  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}


export async function DELETE(request) {
  try {
    const blogId = request.nextUrl.searchParams.get("id");

    if (!blogId) {
      return NextResponse.json(
        { success: false, msg: "Blog ID missing" },
        { status: 400 }
      );
    }

    await blogmodel.findByIdAndDelete(blogId);

    return NextResponse.json({
      success: true,
      msg: "Blog deleted successfully"
    });

  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
