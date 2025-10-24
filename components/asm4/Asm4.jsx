"use client";

import clsx from "clsx";
import { useState } from "react";

function FlipLid() {
  return (
    <div className="group relative h-50 w-50 rounded-full bg-[url('/images/image-1.jpg')] bg-cover bg-center [perspective:500px]">
      {/* Nội dung bên trong hộp */}
      <div className="absolute inset-4 flex items-center justify-center rounded-full bg-green-100">
        <span className="text-lg font-semibold">Sample Text</span>
      </div>

      {/* “Nắp” lật xuống */}
      <div className="absolute inset-4 [transform-origin:bottom] rounded-full bg-[url('/images/image-1.jpg')] bg-cover bg-center shadow-lg transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateX(180deg)]"></div>
    </div>
  );
}

function FlipLid2() {
  return (
    <div className="group relative h-50 w-50 rounded-full bg-[url('/images/image-1.jpg')] bg-cover bg-center p-4 [perspective:500px]">
      <div className="relative h-full w-full rounded-full transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
        <div className="absolute inset-0 flex items-center justify-center rounded-full bg-blue-400 bg-[url('/images/image-1.jpg')] bg-cover bg-center text-xl font-bold text-white">
          FRONT
        </div>

        <div className="absolute inset-0 flex [transform:rotateY(180deg)] items-center justify-center rounded-full bg-red-400 text-xl font-bold text-white [backface-visibility:hidden]">
          BACK
        </div>
      </div>
    </div>
  );
}

function FlipLid3() {
  return (
    <div className="group relative h-50 w-50 rounded-full bg-[url('/images/image-1.jpg')] bg-cover bg-center p-4 [perspective:500px]">
      <div className="relative h-full w-full rounded-full transition-transform duration-700 group-hover:scale-120">
        <div className="absolute inset-0 flex items-center justify-center rounded-full bg-blue-400 bg-[url('/images/image-1.jpg')] bg-cover bg-center text-xl font-bold text-white">
          FRONT
        </div>
      </div>
    </div>
  );
}

function Delay1() {
  return (
    <div className="my-10 flex flex-col gap-4">
      <div class="rounded bg-gray-300 p-4 transition-colors delay-300 duration-500 hover:bg-blue-500">
        Di chuột vào tôi sau 0.3s mới đổi màu
      </div>

      <div class="w-40 rounded bg-pink-400 p-4 text-center transition-transform delay-500 duration-500 hover:translate-x-10">
        Hover tôi nhé
      </div>

      <div class="w-32 animate-bounce rounded bg-green-400 p-4 text-center delay-1000">
        Nhảy sau 1s
      </div>
    </div>
  );
}

function Delay2() {
  return (
    <div className="group relative flex h-100 flex-col gap-4 overflow-hidden">
      <img
        src="/images/image-1.jpg"
        alt="Sample"
        className="h-full w-full object-cover"
      />

      {/* Lớp phủ tối khi hover */}
      <div className="absolute inset-0 bg-black opacity-0 transition-opacity duration-500 group-hover:opacity-20" />

      {/* Hiệu ứng chữ bay vào */}
      <div
        className={clsx(
          "absolute top-1/2 -left-full -translate-y-1/2",
          "rounded-2xl bg-blue-400 px-4 py-3 text-2xl text-white",
          "transition-all delay-300 duration-1000",
          "group-hover:left-1/2 group-hover:-translate-x-1/2",
        )}
      >
        Sample text
      </div>
    </div>
  );
}

function Delay3() {
  const [animated, setAnimated] = useState(false);

  return (
    <div
      onMouseEnter={() => setAnimated(true)}
      className="group relative flex h-100 flex-col gap-4 overflow-hidden"
    >
      <img
        src="/images/image-1.jpg"
        alt="Sample"
        className="h-full w-full object-cover"
      />

      {/* Lớp phủ tối khi hover */}
      <div className="absolute inset-0 bg-black opacity-0 transition-opacity duration-500 group-hover:opacity-20" />

      {/* Hiệu ứng chữ bay vào */}
      <div
        className={clsx(
          "absolute top-1/2 -left-full -translate-y-1/2",
          "rounded-2xl bg-blue-400 px-4 py-3 text-2xl text-white",
          "transition-all delay-300 duration-1000",
          animated
            ? "left-1/2 -translate-x-1/2 opacity-100"
            : "-translate-x-full opacity-0",
        )}
      >
        Sample text
      </div>
    </div>
  );
}

const Asm4 = () => {
  return (
    <div className="flex flex-col items-center justify-center gap-2">
      <div className="self-end">
        <FlipLid />
      </div>

      <FlipLid2 />

      <FlipLid3 />

      <Delay1 />

      <Delay2 />

      <Delay3 />
    </div>
  );
};

export default Asm4;
