"use client";

import Footer from "@/Components/Footer";
import Header from "../Components/header";
import BlogList from "@/Components/BlogList";
import { ToastContainer } from "react-toastify";

export default function Home() {
  return (
    <>
      <ToastContainer theme="dark"/>
      <Header/>
      <BlogList/>
      <Footer/>
    </>
  );
}
