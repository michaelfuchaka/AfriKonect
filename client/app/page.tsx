'use client' 
import React from 'react';
import  Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import {useState} from 'react';



export default function Home() {
    const[activeSection, setActiveSection] = useState('hire');
     
  return (
   
    <main>
      
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />  
         {/*  nav links content */}
        <section>
   {activeSection === 'hire' ?(
    <div>
       <h1>Hire the best freelancers</h1>
         <p>Find talent...</p>
    </div>
   ): (
       <div>
         <h1>Find your next job</h1>
         <p>Browse opportunities...</p>
       </div>
     )}      
    </section>
      
     <Footer />
    </main>
  );
}
