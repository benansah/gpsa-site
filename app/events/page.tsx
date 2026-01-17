"use client"
import { supabase } from "@/lib/supabase/client";
import Image from "next/image";
import { SetStateAction, useState } from "react";
// import { useState, useEffect } from "react";

export default function Events() {
  const eventStates = [ "Upcoming", "Past", "All"];
  
  const [eventType, setEventType] = useState("Upcoming");





   const clicked = (event) => {
    setEventType(event.target.textContent);
    console.log(event.target.textContent);
   }

   const eventArray = [
     {
       "id": 1,
       "name": "Ace your start",
       "Date": "August 5th"
     },
     {
       "id": 2,
       "name": "Ace your start",
       "Date": "August 7th"
     },
     {
       "id": 3,
       "name": "Ace your start",
       "Date": "August 7th"
     },
     {
       "id": 4,
       "name": "Ace your start",
       "Date": "August 5th"
     },
     {
       "id": 5,
       "name": "Ace your start",
       "Date": "August 7th"
     },
     {
       "id": 6,
       "name": "Ace your start",
       "Date": "August 7th"
     },
  ]
  

  return (
    <div className="">
      <h1 className="text-4xl justify-center flex m-4"> GPSA-UHAS Events</h1>
      <div className="event-states justify-center flex m-4">
        {eventStates.map((state) => (
          <button key={state} 
          onClick={clicked}
          className="m-2 p-2 border-2 border-green-800 rounded-xl hover:bg-green-800 hover:text-white">
            {state.charAt(0).toUpperCase() + state.slice(1)}
          </button>
        ))}
      </div>

      <div className="events-list">
        {/* Render events based on selected state */}
        {eventType === "Upcoming" && 
          <div className="grid grid-cols-3 mx-20 gap-4">{
            eventArray.map((event) => (
              <div key={event.id}
              className="">
                <div className="flex flex-col items-center justify-center bg-gray-300 rounded-3xl">
                  <Image src="/uhas.png" alt="image" width={30} height={30} className="grid items-center justify-center bg-red-300"/>
                  <section>                    
                  <div>
                  {event.name}
                  </div>
                  <div>                    
                  {event.Date}
                  </div>
                  </section>
                </div>
              </div>
            ))
          }</div>}
        {eventType === "All" && 
          <p className="justify-center flex">All Events will be displayed here.</p>}
        {eventType === "Past" && 
          <p className="justify-center flex">Past Events will be displayed here.</p>}

      </div>
    </div>    
  )
}