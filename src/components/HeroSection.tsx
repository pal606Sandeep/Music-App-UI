"use client";
import React from 'react'
import Link from 'next/link'
import { Meteors } from "./ui/meteors";
import { Button } from "./ui/moving-border";


function HeroSection() {
  return (
    <div 
    className='h-auto md:h-[40rem] w-full rounded-md flex flex-col items-center justify-center relative overflow-hidden mx-auto py-10 md:0'
    >
                      
       <div 
       className='p-4 relative z-10 w-full text-center'>
 
          <Meteors number={300} /> 
            
          <h1 
          className='mt-12 md:mt-0 text-4xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400'
          >Master The Art Of Music
          </h1>
          
          <p
          className='mt-4 font-normal text-base md:text-lg text-neutral-300 max-w-lg mx-auto'
          >Dive into our Comprensive Music Course and transform your musical journey today. Whether you're a Beginner or Looking to refine your Skills, join us to unlock true potential.</p>
          <div className="mt-4">
            <Link href={"/Courses"}>
            <Button
        borderRadius="1.75rem"
        className="bg- dark:bg-slate-900 text-white dark:text-white border-neutral-200 dark:border-slate-800"
      >
        Explore Coueses
      </Button>
            </Link>
          </div>
        </div> 
    </div>
  )
}

export default HeroSection