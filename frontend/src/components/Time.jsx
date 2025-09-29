// frontend/src/components/Time.jsx
import React, { useEffect, useState } from 'react'
import './Time.css'

const Time = () => {
  const [date,setdate] = useState(new Date());

  useEffect(()=>{
      const timeID = setInterval(() =>{
          setdate(new Date())
      }, 1000);

      return () => clearInterval(timeID);
  },[]);

  return (
      <div className="bg-container">
          <h2 className='tittle'>Digital Time Clock</h2>
          <p className='time-text'>{date.toLocaleTimeString()}</p>
          <p className="date-text">
            {date.toLocaleDateString("en-US", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric"
            })}
          </p>
      </div>
  );
};

export default Time;
