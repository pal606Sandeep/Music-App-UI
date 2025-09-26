"use client";
import React from "react";
import { ContainerScroll } from "./ui/container-scroll-animation";

function BelowFeaturedCourse() {
  return (
    <div className="flex flex-col overflow-hidden bg-gray-900">
    <ContainerScroll
      titleComponent={
        <>
          <h1 className="text-4xl font-semibold text-cyan-400 dark:text-white">
            LEARN THE BEST MUSIC <br />
            <span className="text-4xl md:text-[6rem] font-bold mt-1 leading-none">
              FROM HERE
            </span>
          </h1>
        </>
      }
    >
      <img
      src={`https://img.freepik.com/free-photo/view-futuristic-music-studio_23-2151072981.jpg?semt=ais_hybrid&w=740&q=80`}
        // src={`/linear.webp`}
        alt="hero"
        height={720}
        width={1400}
        className="mx-auto rounded-2xl object-cover h-full object-left-top"
        draggable={false}
      />
    </ContainerScroll>
  </div>
  )
}

export default BelowFeaturedCourse