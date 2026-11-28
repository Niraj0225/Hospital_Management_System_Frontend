
import { Avatar } from "@mantine/core";
import {
  IconMail,
  IconCalendar,
  IconPhone,
  IconMapPin,
  IconFingerprint,
  IconDroplet,
} from "@tabler/icons-react";

const PatientCard = ({
  name,
  email,
  dob,
  phone,
  address,
  aadhaarNo,
  bloodGroup,
}: any) => {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-200 overflow-hidden">

      {/* Header */}
      <div className="p-4 flex items-center gap-3 border-b border-slate-100">
        <Avatar
          name={name}
          color="initials"
          variant="filled"
          size={52}
          radius="md"
        />

        <div className="flex-1 min-w-0">
          <h3 className="text-base font-bold text-slate-800 truncate">
            {name}
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            Patient Profile
          </p>
        </div>

        <div className="flex items-center gap-1.5 bg-red-50 border border-red-100 px-3 py-2 rounded-lg">
          <IconDroplet size={18} className="text-red-500" />
          <span className="text-sm font-bold text-red-600">
            {bloodGroup}
          </span>
        </div>
      </div>

      {/* Patient Details */}
      <div className="p-4">
        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
          Patient Details
        </h4>

        <table className="w-full text-sm">
          <tbody>
            <tr className="border-b border-slate-100">
              <td className="py-3 w-10">
                <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
                  <IconMail size={17} className="text-blue-600" />
                </div>
              </td>
              <td className="py-3 text-slate-500">Email :</td>
              <td className="py-3 text-right font-medium text-slate-700 break-all">
                {email}
              </td>
            </tr>

            <tr className="border-b border-slate-100">
              <td className="py-3">
                <div className="w-8 h-8 rounded-lg bg-purple-50 flex items-center justify-center">
                  <IconCalendar size={17} className="text-purple-600" />
                </div>
              </td>
              <td className="py-3 text-slate-500">Date of Birth :</td>
              <td className="py-3 text-right font-medium text-slate-700">
                {dob}
              </td>
            </tr>

            <tr className="border-b border-slate-100">
              <td className="py-3">
                <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center">
                  <IconPhone size={17} className="text-green-600" />
                </div>
              </td>
              <td className="py-3 text-slate-500">Phone :</td>
              <td className="py-3 text-right font-medium text-slate-700">
                {phone}
              </td>
            </tr>

            <tr className="border-b border-slate-100">
              <td className="py-3">
                <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center">
                  <IconMapPin size={17} className="text-orange-600" />
                </div>
              </td>
              <td className="py-3 text-slate-500">Address :</td>
              <td className="py-3 text-right font-medium text-slate-700 wrap-break-word">
                {address}
              </td>
            </tr>

            <tr>
              <td className="py-3">
                <div className="w-8 h-8 rounded-lg bg-teal-50 flex items-center justify-center">
                  <IconFingerprint size={17} className="text-teal-600" />
                </div>
              </td>
              <td className="py-3 text-slate-500">Aadhaar No. :</td>
              <td className="py-3 text-right font-medium text-slate-700">
                {aadhaarNo}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="px-4 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
        <span className="text-xs text-slate-500">
          Blood Group
        </span>
        <span className="text-xs font-semibold text-slate-700">
          {bloodGroup}
        </span>
      </div>
    </div>
  );
};

export default PatientCard;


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