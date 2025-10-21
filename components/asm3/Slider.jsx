"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import "./index.css";
import clsx from "clsx";

export const images = [
  "/images/image-1.jpg",
  "/images/image-2.jpg",
  "/images/image-3.jpg",
  "/images/image-4.jpg",
  "/images/image-5.jpg",
];

export const descriptions = [
  "Small🐶 breeds like Chihuahuas, Pomeranians, or Dachshunds are known for their playful, energetic, and loyal nature. Despite their size, many small dogs have big personalities and love attention. They make great companions and are often affectionate with their owners.",
  "🐻s are large, powerful mammals found in forests, mountains, and even Arctic regions. There are different species like the grizzly bear, polar bear, and black bear. They are omnivores, eating fish, berries, honey, and even small animals. Some bears hibernate in winter to conserve energy.",
  "The giant 🐼 is a black-and-white bear native to China. They mainly eat bamboo and are known for their cute, round faces and slow, peaceful nature. Despite their bear-like appearance, they are not aggressive and love climbing trees!",
  "🦁Known as the 'King of the Jungle,' lions are powerful big cats that live in groups called prides. Found mainly in Africa, male lions are known for their majestic manes, while lionesses do most of the hunting. They are skilled hunters, preying on zebras, antelopes, and other animals.",
  "The tallest land animal, 🦒 have long necks that help them reach tree leaves for food. Native to Africa, they have unique spotted coats and can run surprisingly fast despite their size. Their long legs also make them excellent kickers against predators like lions.",
];

const getRandomNumber = () => Math.floor(Math.random() * 41) - 20;

const Controls = ({ setIndex }) => {
  return (
    <div className="absolute bottom-10 left-1/2 flex -translate-x-1/2 gap-2">
      <button
        className="cursor-pointer rounded-full bg-gray-100 p-1.5 text-gray-600 transition-colors hover:bg-gray-200"
        onClick={() =>
          setIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))
        }
      >
        <ArrowLeft size={18} />
      </button>
      <button
        className="cursor-pointer rounded-full bg-gray-100 p-1.5 text-gray-600 transition-colors hover:bg-gray-200"
        onClick={() =>
          setIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))
        }
      >
        <ArrowRight size={18} />
      </button>
    </div>
  );
};

const Slider = () => {
  const [index, setIndex] = useState(1);

  return (
    //   Container
    <div className="relative flex min-h-screen items-center justify-center border">
      <div className="flex flex-col items-center gap-x-20 lg:flex-row lg:items-start">
        <div className="relative h-[300px] w-[300px] sm:h-[400px] sm:w-[400px]">
          {images.map((image, i) => (
            <img
              key={i}
              src={image}
              className={`absolute h-full w-full rounded-3xl object-cover transition-all duration-300 ${
                i === index ? "activeImage" : "inactiveImage"
              }`}
              style={{
                transform: `rotate(${index === i ? 0 : getRandomNumber()}deg)`,
              }}
            />
          ))}
        </div>

        {/* Descriptions */}
        <div className="relative mt-22 w-[320px] sm:w-[400px] lg:mt-5">
          {descriptions.map((desc, i) => (
            <p
              className={`absolute text-center text-gray-600 transition-all duration-300 sm:text-xl ${
                i === index ? "activeDesc delay-200" : "inactiveDesc"
              }`}
              key={i}
            >
              {desc}
            </p>
          ))}
        </div>
      </div>

      <Controls setIndex={setIndex} />
    </div>
  );
};

export default Slider;
