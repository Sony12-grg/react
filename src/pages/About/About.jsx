import React from 'react'
import Mainlayout from '../../Layout/Mainlayout.jsx'
import Header from '../../assets/components/Header.jsx'
import Home from '../home/Home.jsx'
export default function About() {
  return (
    <div>
      <div id="about" className='bg-[#8B5F5B] h-[1350px] w-full '>
        <h1 className='text-center text-white text-4xl font-bold py-20'>ABOUT</h1>
        <div className=' flex  flex-col gap-8 max-w-4xl mx-auto'>
            <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Consequuntur eius saepe atque fugiat! Mollitia ipsum dicta beatae quo, voluptatem atque!Lorem ipsum, dolor sit amet consectetur adipisicing elit. Consequuntur maiores doloribus at quidem neque odio dolore, tempora labore sint pariatur.
            </p>
            
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
            <p>Lorem ipsum dolor sit amet.</p>
            <img src="https://www.w3schools.com/w3images/onepage_restaurant.jpg" alt="" />
            <div>
                <h1 className='text-white font-bold text-3xl mb-8'>OPENING HOURS</h1>
                <div className='flex flex-wrap space-x-36 space-y-10 text-white mb-10'>
                    <p>MON & TUE CLOSED</p>
                    <p>FRIDAY 10:00 - 12:00</p>
                     <p>WEDNESDAY 10:00-24:00</p>
                    <p>SATURDAY 10:00 - 23:00</p>
                    <p>THURSDAY 10:00 - 24:00</p>
                    <p>SUNDAY CLOSED</p>
                </div>
            </div>
        </div>
      </div>
    <img src="https://www.w3schools.com/w3images/map.jpg" alt="about image" className='w-full' />
    </div>
  )
}
