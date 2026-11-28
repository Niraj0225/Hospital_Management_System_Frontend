import { ScrollArea } from '@mantine/core';
import { patients } from '../../../Data/DashboardDate';
import { useEffect, useState } from 'react';
import { getAllPatients } from '../../../Service/PatientProfileService';


const Patients = () => {
  const[patientsData, setPatientsData]=useState<any[]>(patients)

    useEffect(()=>{
        getAllPatients().then((res)=>{
            // console.log(res);
            setPatientsData(res);
        }).catch((err)=>{
            console.error(err);
        })
    }, [])
    const card=(app:any)=>{
       return <div className=" p-3 mb-3 border rounded-xl flex justify-between border-l-4 border-green-500 shadow-md bg-green-100">
            <div>
                <div className="font-medium">{app.name}</div>
                <div className="text-sm text-gray-500">{app.email}</div>
            </div>
             <div className='text-right'>
                <div className="text-sm text-gray-500">Address: {app.address}</div>
                <div className="text-sm text-gray-500">Blood Group: {app.bloodGroup}</div>
            </div>
       
        </div>
    }
    
  return (
    <div className="p-3 rounded-xl bg-green-50 shadow-xl flex flex-col gap-3">
        <div className="text-xl font-semibold">Patients</div>
        <div className="">
            <ScrollArea.Autosize mah={300} mx='auto'>
                {patientsData.map((app)=>card(app))}
            </ScrollArea.Autosize>
        </div>
    </div>
  )
}

export default Patients

