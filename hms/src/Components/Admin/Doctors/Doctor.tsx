import { useEffect, useState } from "react"
import DoctorCard from "./DoctorCard"
import { getAllDoctors } from "../../../Service/DoctorProfileService"
import { IconUsers } from "@tabler/icons-react"


const Doctor = () => {
    const[patients, setPatients]=useState<any[]>([])

    useEffect(()=>{
        getAllDoctors().then((res)=>{
            console.log(res);
            setPatients(res);
        }).catch((err)=>{
            console.error(err);
        })
    }, [])
  return (
    <div>
         <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-slate-200">
            <div className="p-2 rounded-lg bg-primary-50">
                <IconUsers size={21} className="text-primary-600" />
            </div>
            <div>
                <h2 className="text-lg font-bold text-slate-800">DOCTORS </h2>
                <p className="text-xs text-slate-500">Doctors information and records</p>
            </div>
        </div>
        <div className="grid grid-cols-4 gap-5">
            {
                patients.map((patient)=>(

                    <DoctorCard key={patient.id} {...patient}/>
                ))
            }
        </div>
      
    </div>
  )
}

export default Doctor  