import { ScrollArea } from '@mantine/core';
import { appointments } from '../../../Data/DashboardDate';
import { useEffect, useState } from 'react';
import { getTodaysAppointments } from '../../../Service/AppointmentService';
import { formatTime12Hour } from '../../Utility/DateUtility';


const Appointment = () => {
    const[tdAppointment, setTdAppointment]=useState<any[]>(appointments)
    useEffect(()=>{
        getTodaysAppointments().then((res)=>{
            setTdAppointment(res);
            // console.log("appointment",res)
        }).catch((err)=>{
            console.error(err)
        })
    },[])
    const card=(app:any)=>{
       return <div className="w-115 p-3 mb-3 border rounded-xl flex justify-between border-l-4 border-violet-500 shadow-md bg-violet-100" key={app.id}>
            <div>
                <div className="font-medium">{app.patientName}</div>
                <div className="text-sm text-gray-500">Dr. {app.doctorName}</div>
            </div>
             <div className='text-right'>
                <div className="font-medium">{formatTime12Hour(app.appointmentTime)}</div>
                <div className="text-sm text-gray-500">{app.reason}</div>
            </div>
       
        </div>
    }
    
  return (
    <div className="p-3 rounded-xl bg-violet-50 shadow-xl flex flex-col gap-3">
        <div className="text-xl font-semibold">Today's Appointment</div>
        <div className="">
            <ScrollArea.Autosize mah={300} mx='auto'>
                {tdAppointment.map((app)=>card(app))}
            </ScrollArea.Autosize>
        </div>
    </div>
  )
}

export default Appointment

