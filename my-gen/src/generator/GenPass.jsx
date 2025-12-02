import React, { useState } from 'react'
// import { FaRegCopy } from "react-icons/fa";
// import { GoArrowRight } from "react-icons/go";

const GenPass = () => {
    const capitals="ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    const lowers="abcdefghijklmnopqrstuvwxyz"
    const specialchars="!@#$%^&*()_"
    const nums="0123456789"
    

    const[password,setPassword]=useState("")
    const[length,setLength]=useState(0)
    const[Upper,setUpper]=useState(false)
    const[Lower,setLower]=useState(false)
    const[Number,setNumber]=useState(false)
    const[Symbol,setSymbol]=useState(false)
   


    const generatePassword=()=>{
        var str=""
        if(Upper){
            str+=capitals
        }
        if(Lower){
            str+=lowers
        }
        if(Number){
            str+=nums
        }
        if(Symbol){
            str+=specialchars
        }
var pwd=""
        for(var i=0;i<length;i++){
            var randomindex=Math.floor(Math.random() * str.length)
            var randomchar=str[randomindex]
            pwd+=randomchar

        }
        setPassword(pwd)

    }


  return (
    <div className='w-screen h-screen bg-white '>
        <div className="relative top-50">
            <h1>Password Generator</h1>
            <div className="flex flex-col justify-center items-center ">

                {/* password field */}
                <div className="pb-5 bg-amber-400">
                    <p><input type="text" value={password?password:"P4$5W0rD"} className="w-60 px-3 py-4"  disabled  /><FaRegCopy /></p>

                </div>

                {/* prefereces section */}
                <div className="flex flex-col justify-center">

                    <div className=" flex gap-10">
                        <p>Characters length</p>
                        <h1>{length}</h1>
                    </div>

                     <input type="range" width={50} min={4} max={10} onChange={(e)=>setLength(parseInt(e.target.value))}/> 
<div className="flex flex-col gap-y-2">
                        <p><input type="checkbox" onChange={()=>setUpper(!Upper)} /> Include Uppercase Letters</p>
                        <p><input type="checkbox" onChange={()=>setLower(!Lower)}/> Include Lowercase Letters</p>
                        <p><input type="checkbox" onChange={()=>setNumber(!Number)}/> Include Numbers</p>
                        <p><input type="checkbox" onChange={()=>setSymbol(!Symbol)}/> Include Symbols </p>
                     </div>

                     <button onClick={generatePassword}>Generate <GoArrowRight /></button>
                     







                </div>
            </div>
        </div>
    </div>
  )
}

export default GenPass
