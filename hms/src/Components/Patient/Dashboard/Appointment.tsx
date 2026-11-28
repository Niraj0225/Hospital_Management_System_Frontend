import { ScrollArea } from '@mantine/core';
import { useEffect, useState } from 'react';
import { getAppointmentByPatient } from '../../../Service/AppointmentService';
import { useSelector } from 'react-redux';
import { formatDate, formatTime12Hour } from '../../Utility/DateUtility';


const Appointment = () => {
  const[appointments, setAppointments]=useState<any[]>([]);
  const user=useSelector((state:any)=>state.user)
  useEffect(()=>{
    getAppointmentByPatient(user.profileId).then((res)=>{
        setAppointments(res);
    }).catch((err)=>{
        console.log(err)
    })
  },[])

    const card=(app:any)=>{
       return <div className="p-3 mb-3 border rounded-xl flex justify-between items-center border-l-4 border-blue-500 shadow-md bg-blue-100" key={app.id}>
            <div className=''>
                <div className="font-medium">{app.doctorName}</div>
                <div className="text-sm text-gray-500">{app.reason}</div>
            </div>
            <div className='text-right'>
                <div className="text-sm text-gray-500">{formatDate(app.appointmentTime)}</div>
                <div className="font-medium">{formatTime12Hour(app.appointmentTime)}</div>
            </div>
        </div>
    }
    
  return (
    <div className="p-3 rounded-xl bg-blue-50 shadow-xl flex flex-col gap-3">
        <div className="text-xl font-semibold">Appointments</div>
        <div className="">
            <ScrollArea.Autosize mah={300} mx='auto'>
                {appointments.map((app)=>card(app))}
            </ScrollArea.Autosize>
        </div>
    </div>
  )
}

export default Appointment

