import React, { useEffect, useState } from 'react'

export default function UseLocalStorages(key,initialValues) {
    const[value,setValues]=useState(()=>{
        try{
        const data=localStorage.getItem(key)
        return setValues ?JSON.parse(data) : initialValues;
        }catch(error){
            console.log("laoding error",error)
            return initialValues;
        }
    })
    useEffect(()=>{
        try{
        localStorage.setItem(key,JSON.stringify(value))
        }catch(error){
            console.log("Error while loading the data:",error)
        }
    },[key,value])
  return [value,setValues]
}

