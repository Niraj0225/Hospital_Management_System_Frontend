import { ScrollArea } from '@mantine/core';
import { medicines } from '../../../Data/DashboardDate';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { getMedicinesConsumedByPatient } from '../../../Service/AppointmentService';


const Medication = () => {
     const user=useSelector((state:any)=>state.user)
    const[data,setData]=useState<any[]>(medicines)
    useEffect(()=>{
        getMedicinesConsumedByPatient(user.profileId).then((res)=>{
            setData(res);
        
        }).catch((err)=>{
            console.log(err);
        })
    },[])

    const card=(app:any)=>{
       return <div className="w-115 p-3 mb-3 border rounded-xl flex items-center justify-between border-l-4 border-green-500 shadow-md bg-green-100">
            <div>
                <div className="font-medium">{app.name}</div>
                <div className="text-sm text-gray-500">{app.instructions}</div>
            </div>
             <div className='text-right'>
                <div className="font-medium">{app.doses}</div>
                <div className="text-sm text-gray-500"> {app.frequency}</div>
            </div>
       
        </div>
    }
    
  return (
    <div className="p-3 rounded-xl bg-green-50 shadow-xl flex flex-col gap-3">
        <div className="text-xl font-semibold">Medication</div>
        <div className="">
            <ScrollArea.Autosize mah={300} mx='auto'>
                {data.map((app)=>card(app))}
            </ScrollArea.Autosize>
        </div>
    </div>
  )
}

export default Medication

