import {
  IconNote,
  IconEmergencyBed,
  IconClock,
  IconUser,
  IconProgress,
  IconPhone,
} from "@tabler/icons-react";
import { formatDateWithTime } from "../../Utility/DateUtility";
import { Tag } from "primereact/tag";
import { useNavigate } from "react-router-dom";


const ApCard = ({
    id,
  patientName,
  phone,
  notes,
  reason,
  status,
  appointmentTime,
  
}: any) => {
  const navigate=useNavigate();
    const getSeverity = (status: string) => {
        switch (status) {
            case 'CANCELLED':
                return 'danger';

            case 'COMPLETED':
                return 'success';

            case 'SCHEDULED':
                return 'info';

            case 'negotiation':
                return 'warning';

            default:
                return null;
        }
    };
  return (
    <div onClick={()=>navigate(""+ id)} className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-200 overflow-hidden">

      {/* Patient Details */}
      <div className="p-4" key={id}>
        <h4 className="text-xs font-bold text-primary-400 uppercase tracking-wider mb-3">
          Patient Details
        </h4>

        <table className="w-full text-sm">
          <tbody>
            <tr className="border-b border-slate-100">
              <td className="py-3">
                <div className="w-8 h-8 rounded-lg bg-purple-50 flex items-center justify-center">
                  <IconUser size={17} className="text-purple-600" />
                </div>
              </td>
              <td className="py-3 text-slate-500">Patient Name :</td>
              <td className="py-3 text-right font-medium text-slate-700">
                {patientName}
              </td>
            </tr>

             <tr className="border-b border-slate-100">
              <td className="py-3">
                <div className="w-8 h-8 rounded-lg bg-purple-50 flex items-center justify-center">
                  <IconPhone size={17} className="text-purple-600" />
                </div>
              </td>
              <td className="py-3 text-slate-500">Phone No. :</td>
              <td className="py-3 text-right font-medium text-slate-700">
                +91 {phone}
              </td>
            </tr>

            <tr className="border-b border-slate-100">
              <td className="py-3">
                <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center">
                  <IconNote size={17} className="text-green-600" />
                </div>
              </td>
              <td className="py-3 text-slate-500">Notes :</td>
              <td className="py-3 text-right font-medium text-slate-700">
                {notes}
              </td>
            </tr>

            <tr className="border-b border-slate-100">
              <td className="py-3">
                <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center">
                  <IconEmergencyBed size={17} className="text-orange-600" />
                </div>
              </td>
              <td className="py-3 text-slate-500">Reason :</td>
              <td className="py-3 text-right font-medium text-slate-700 wrap-break-word">
                {reason}
              </td>
            </tr>

            <tr>
              <td className="py-3">
                <div className="w-8 h-8 rounded-lg bg-teal-50 flex items-center justify-center">
                  <IconClock size={17} className="text-teal-600" />
                </div>
              </td>
              <td className="py-3 text-slate-500">Appointment Time :</td>
              <td className="py-3 text-right font-medium text-slate-700">
                {formatDateWithTime(appointmentTime)}
              </td>
            </tr>

            <tr className="border-b border-slate-100">
              <td className="py-3 w-10">
                <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
                  <IconProgress size={17} className="text-blue-600" />
                </div>
              </td>
              <td className="py-3 text-slate-500">Status :</td>
              <td className="py-3 text-right font-medium text-slate-700 break-all">
               <Tag value={status} severity={getSeverity(status)} />
              </td>
            </tr>
          </tbody>
        </table>
      </div>

    
    </div>
  );
};

export default ApCard;


// {
//     "id": 1,
//     "name": "Niraj",
//     "email": "niraj@gmail.com",
//     "dob": "2025-09-12",
//     "phone": "5641485411",
//     "address": "ddfasdfdasfdasfadsfad",
//     "aadhaarNo": "515151515150",
//     "bloodGroup": "AB-"
// }