import { ScrollArea } from '@mantine/core';
import { doctors } from '../../../Data/DashboardDate';
import { useEffect, useState } from 'react';
import { getAllDoctors } from '../../../Service/DoctorProfileService';


const Doctors = () => {
   const[doctor, setDoctor]=useState<any[]>(doctors)

    useEffect(()=>{
        getAllDoctors().then((res)=>{
            // console.log(res);
            setDoctor(res);
        }).catch((err)=>{
            console.error(err);
        })
    }, [])

    const card=(app:any)=>{
       return <div className=" p-3 mb-3 border rounded-xl flex justify-between border-l-4 border-violet-500 shadow-md bg-violet-100">
            <div>
                <div className="font-medium">{app.name}</div>
                <div className="text-sm text-gray-500">{app.email}</div>
            </div>
             <div className='text-right'>
                <div className="font-medium">{app.address}</div>
                <div className="text-sm text-gray-500">Department: {app.department}</div>
            </div>
       
        </div>
    }
    
  return (
    <div className="p-3 rounded-xl bg-violet-50 shadow-xl flex flex-col gap-3">
        <div className="text-xl font-semibold">Doctors</div>
        <div className="">
            <ScrollArea.Autosize mah={300} mx='auto'>
                {doctor.map((app)=>card(app))}
            </ScrollArea.Autosize>
        </div>
    </div>
  )
}

export default Doctors

