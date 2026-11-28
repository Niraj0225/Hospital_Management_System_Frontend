import { useEffect, useState } from "react";
import { useSelector } from "react-redux"
import { getUserProfile } from "../../../Service/UserService";
import useProtectedImage from "../../Dropzone/useProtectedImage";
import { Avatar } from "@mantine/core";
import { getPatient } from "../../../Service/PatientProfileService";
import { patients } from "../../../Data/DashboardDate";


const Welcome = () => {
    const user=useSelector((state:any)=>state.user);
    const [picId, setPicId]=useState<string | null>(null)
    const[patientInfo, setPatientInfo]=useState<any>(patients)
  useEffect(()=>{
    if(!user) return;
    getUserProfile(user.id).then((data)=>{
      setPicId(data);
    }).catch((error)=>{
      console.log(error);
    })

     getPatient(user.profileId).then((res)=>{
          
            setPatientInfo(res);
        }).catch((err)=>{
            console.error(err);
        })
        
  },[user?.id])
 

  const url= useProtectedImage(picId);
  return (
    <div className="p-5 shadow-sm rounded-xl bg-blue-50 flex flex-col gap-3">
        <div className="flex justify-between items-center">
            <div>
                <div>Welcome back</div>
                <div className="text-3xl font-semibold text-blue-600">{user.name}</div>
                <div className="text-sm"> <span className="font-semibold">Blood Group:</span> {patientInfo.bloodGroup}</div>
                <div className="text-sm"><span className="font-semibold">Address:</span> {patientInfo.address}</div>
                <div className="text-sm"><span className="font-semibold">Phone:</span> {patientInfo.phone}</div>
            </div>
            <Avatar variant="filled" src={url} size={150} alt="it's me"/>
        </div>
        <div className="flex gap-5">
            <div className="p-3 rounded-xl bg-violet-200">
                <div className="text-sm">Visits</div>
                <div className="text-lg font-semibold text-violet-600">120+</div>
            </div>
             <div className="p-3 rounded-xl bg-orange-200">
                <div className="text-sm">Medications</div>
                <div className="text-lg font-semibold text-orange-600">80+</div>
            </div>
        </div>
    </div>
  )
}

export default Welcome