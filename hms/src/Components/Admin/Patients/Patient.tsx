import { useEffect, useState } from "react"
import { getAllPatients } from "../../../Service/PatientProfileService"
import PatientCard from "./PatientCard"
import { IconUsers } from "@tabler/icons-react"




const Patient = () => {
    const[patients, setPatients]=useState<any[]>([])

    useEffect(()=>{
        getAllPatients().then((res)=>{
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
                <h2 className="text-lg font-bold text-slate-800">PATIENTS</h2>
                <p className="text-xs text-slate-500">Patient information and records</p>
            </div>
        </div>
        <div className="grid grid-cols-4 gap-5">
            {
                patients.map((patient)=>(

                    <PatientCard key={patient.id} {...patient}/>
                ))
            }
        </div>
            
    </div>
  )
}

export default Patient  