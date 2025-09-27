'use client'
import { useState, useEffect } from "react";
import Script from "next/script";
export default function Home() {

  const [formModal, SetFormModal] = useState<boolean>(false)

  return (
    <div className="flex flex-col items-center">
      <div className={formModal ? "bg-[#00000063] h-screen w-full absolute z-0" : "hidden"}></div>
      <h1 className="text-3xl">Shop</h1>
      <button onClick={() => SetFormModal(!formModal)} className="cursor-pointer shadow rounded-[5px] w-30">Buy</button>
      <form action="" className={formModal ? "flex flex-col shadow w-100 relative z-1 bg-[white] rounded-[5px] p-3" : "hidden"}>
        <button type="button" className="absolute top-3 right-3 cursor-pointer" onClick={() => SetFormModal(!formModal)}>X</button>
        <input type="text" placeholder="Name" className="border rounded-[5px] border-gray-400 mt-8"/>
        <input type="text" placeholder="Email" className="border rounded-[5px] border-gray-400"/>
        <input type="text" placeholder="Phone" className="border rounded-[5px] border-gray-400"/>
        <button type="submit" className="cursor-pointer bg-blue-500 text-white w-50 self-center rounded-[5px] mt-5">Submit</button>
      </form>
      <Script src="https://telegram.org/js/telegram-web-app.js" strategy="beforeInteractive"></Script>
    </div>
  );
}
