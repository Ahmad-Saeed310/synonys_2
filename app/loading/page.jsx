"use client"

import gsap from "gsap";

import {useGSAP } from "@gsap/react";

const Loading = () => {
const boxes = [1,2,3,4,5,6,7]

var tl = gsap.timeline({stagger: 0.2,});

// useGSAP(()=>{
//   tl.from(".box", {y: -100, opacity: 0,stagger: 0.2,});
//   tl.to(".box", {y: 100, opacity: 1,stagger: 0.2,});
//   tl.to(".box", {y: 0, opacity: 1, delay:0});
// }, [])


useGSAP(() => {
  // const tl = gsap.timeline();

  // tl.from(".box", {
  //   // Even index (0, 2, 4, 6) comes from -100 (top)
  //   // Odd index (1, 3, 5) comes from 100 (bottom)
  //   y: (index) => (index % 2 === 0 ? -100 : 100),
  //   opacity: 0,
  //   stagger: { from: "center", amount: 0.2,yoyo:true },
  // })
  // // Bounce past the center in the opposite direction of where they started
  // .to(".box", {
  //   y: (index) => (index % 2 === 0 ? 100 : 100),
  //  stagger: { from: "center", amount: 0.4,repeat:-1,duration:5,yoyo:true},
  // })
  // // Settle into final resting position
  // .to(".box", {
  //   y: 0,
  //   stagger: { from: "center", amount: 0.2 },
  // });
  const tl = gsap.timeline();

  tl.from(
    ".box",
    { y: -200, opacity: 0,stagger:0.02,duration:0.3 }, 
  );
  tl.to(".box",{
    y:200,stagger:.02,duration:.3,repeat:-1,yoyo:true,scale:1.2,ease:"power1.inOut"
  })
}, []);

  return (
    <div className="flex items-center justify-center h-screen">
      {boxes.map((box)=>{
        return(
            <div className=" box bg-red-300 h-[20vh] w-[20vh] m-2" key={box}>{box}</div>
        )
      })}
    </div>
  );
}

export default Loading;