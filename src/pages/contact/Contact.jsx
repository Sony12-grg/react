import React from 'react'

export default function Contact() {
  return (
    <div >
       <div id="contact" className='bg-[#6C7A81] w-full h-[900px]  '>
          <h1 className='text-center py-18 text-4xl text-white font-bold'>CONTACT</h1>
        <div className='max-w-4xl mx-auto flex flex-col gap-8 text-white text-xl'>
          <p>Find us at some address at some place or call us at 05050515-122330
          </p>
          <p><span className='bg-black text-white px-2'>FYI!</span> We offer full-service catering for any event, large or small. We understand your needs and we will cater the food to satisfy the biggerst criteria of them all, both look and taste.</p>
          <p><span className='font-bold text-2xl'>Reserve </span> a table, ask for today's special or just send us a message:</p>
        </div>
        <form action="" className='max-w-4xl mx-auto mt-12 mb-12'>
            <div className='flex flex-col gap-4' >
                <input type="text" placeholder='NAME' className='bg-white py-5 px-2'/>
                <input type="text" placeholder='HOW MANY PEOPLE' className='bg-white py-5 px-2'/>
                <input type="datetime-local" placeholder='11/16/2020 8:00 PM' className='bg-white py-5 px-2'/>
                <input type="text" placeholder='MESSAGE' className='bg-white py-5 px-2'/>
                <button className='bg-white py-5'>SEND MESSAGE</button>
                </div>
        </form>
       </div>
    </div>
  )
}
