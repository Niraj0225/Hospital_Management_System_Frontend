import axiosInstance from "../Interceptor/AxiosInterceptor"

const scheduleAppointment=async(data:any)=>{
    return axiosInstance.post('/appointment/schedule',data)
    .then((response:any)=>response.data)
    .catch((error:any)=>{throw error;})
}

const cancleAppointment=async(id:any)=>{
    return axiosInstance.put('/appointment/cancel/' + id)
    .then((response:any)=>response.data)
    .catch((error:any)=>{throw error;})
}

const getAppointment=async(id:any)=>{
    return axiosInstance.get('/appointment/get/' + id)
    .then((response:any)=>response.data)
    .catch((error:any)=>{throw error;})
}

const getAppointmentDetails=async(id:any)=>{
    return axiosInstance.get('/appointment/get/details/' + id)
    .then((response:any)=>response.data)
    .catch((error:any)=>{throw error;})
}

const getAppointmentByPatient=async(patientId:any)=>{
    return axiosInstance.get('/appointment/getAllByPatient/' + patientId)
    .then((response:any)=>response.data)
    .catch((error:any)=>{throw error;})
}

const getAppointmentByDoctor=async(doctorId:any)=>{
    return axiosInstance.get('/appointment/getAllByDoctor/' + doctorId)
    .then((response:any)=>response.data)
    .catch((error:any)=>{throw error;})
}

const createAppointmentReport=async(data:any)=>{
    return axiosInstance.post('/appointment/report/create', data )
    .then((response:any)=>response.data)
    .catch((error:any)=>{throw error;})
}

const isRecordsExists=async(appointmentId:any)=>{
    return axiosInstance.get('/appointment/report/isRecordExists/' + appointmentId)
    .then((response:any)=>response.data)
    .catch((error:any)=>{throw error;})
}

const getReportsByPatientId=async(patientId:any)=>{
    return axiosInstance.get('/appointment/report/getRecordsByPatientId/' + patientId)
    .then((response:any)=>response.data)
    .catch((error:any)=>{throw error;})
}

const getPrescriptionByPatientId=async(patientId:any)=>{
    return axiosInstance.get('/appointment/report/getPrescriptionByPatientId/' + patientId)
    .then((response:any)=>response.data)
    .catch((error:any)=>{throw error;})
}

const getAllPrescriptions=async()=>{
    return axiosInstance.get('/appointment/report/getAllPrescriptions')
    .then((response:any)=>response.data)
    .catch((error:any)=>{throw error;})
}

const getMedicinesByPrescriptionId=async(prescriptionId:any)=>{
    return axiosInstance.get('/appointment/report/getMedicinesByPrescriptionId/' + prescriptionId)
    .then((response:any)=>response.data)
    .catch((error:any)=>{throw error;})
}

const getAppointmentCountByPatientId=async(patientId:any)=>{
    return axiosInstance.get('/appointment/countByPatient/' + patientId)
    .then((response:any)=>response.data)
    .catch((error:any)=>{throw error;})
}

const getAppointmentCountByDoctorId=async(doctorId:any)=>{
    return axiosInstance.get('/appointment/countByDoctor/' + doctorId)
    .then((response:any)=>response.data)
    .catch((error:any)=>{throw error;})
}

const countAllAppointments=async()=>{
    return axiosInstance.get('/appointment/visitCount')
    .then((response:any)=>response.data)
    .catch((error:any)=>{throw error;})
}

const countReasonsByPatient=async(patientId:any)=>{
    return axiosInstance.get('/appointment/countReasonsByPatient/' + patientId)
    .then((response:any)=>response.data)
    .catch((error:any)=>{throw error;})
}

const countReasonsByDoctor=async(doctorId:any)=>{
    return axiosInstance.get('/appointment/countReasonsByDoctor/' + doctorId)
    .then((response:any)=>response.data)
    .catch((error:any)=>{throw error;})
}

const countReasons=async()=>{
    return axiosInstance.get('/appointment/countReasons')
    .then((response:any)=>response.data)
    .catch((error:any)=>{throw error;})
}

const getMedicinesConsumedByPatient=async(patientId:any)=>{
    return axiosInstance.get('/appointment/getMedicinesByPatient/' + patientId)
    .then((response:any)=>response.data)
    .catch((error:any)=>{throw error;})
}

const getTodaysAppointments=async()=>{
    return axiosInstance.get('/appointment/today')
    .then((response:any)=>response.data)
    .catch((error:any)=>{throw error;})
}
export {scheduleAppointment, cancleAppointment, getAppointment, getAppointmentDetails, getAppointmentByPatient, 
    getAppointmentByDoctor, createAppointmentReport, isRecordsExists, getReportsByPatientId, getPrescriptionByPatientId,
    getAllPrescriptions, getMedicinesByPrescriptionId, getAppointmentCountByDoctorId, getAppointmentCountByPatientId, getMedicinesConsumedByPatient,
getTodaysAppointments, countAllAppointments, countReasons, countReasonsByDoctor, countReasonsByPatient}