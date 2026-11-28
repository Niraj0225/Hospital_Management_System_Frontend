
import { Avatar } from "@mantine/core";
import {
  IconMail,
  IconCalendar,
  IconPhone,
  IconMapPin,
  IconLicense,
  IconStethoscope,
  IconBuildingHospital,
  IconBriefcase,
} from "@tabler/icons-react";

const DoctorCard = ({
  name,
  email,
  dob,
  phone,
  address,
  licenseNo,
  specialization,
  department,
  totalExp,
}: any) => {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-200 overflow-hidden">

      {/* Header */}
      <div className="p-4 flex items-center gap-3 border-b border-slate-100 bg-linear-to-r from-teal-50 to-cyan-50">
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
            Medical Professional
          </p>
        </div>

        <div className="bg-teal-100 text-teal-700 px-3 py-2 rounded-lg text-xs font-semibold shrink-0">
          {totalExp} Exp.
        </div>
      </div>

      {/* Doctor Information */}
      <div className="p-4">

        {/* Specialization & Department */}
        <div className="grid grid-cols-2 gap-2 mb-4">
          <div className="bg-blue-50 rounded-lg p-3 min-w-0">
            <div className="flex items-center gap-1.5 mb-2">
              <IconStethoscope size={16} className="text-blue-600 shrink-0" />
              <span className="text-[11px] text-blue-600 font-medium">
                Specialization
              </span>
            </div>
            <p className="text-xs font-semibold text-slate-800 wrap-break-word">
              {specialization}
            </p>
          </div>

          <div className="bg-purple-50 rounded-lg p-3 min-w-0">
            <div className="flex items-center gap-1.5 mb-2">
              <IconBuildingHospital size={16} className="text-purple-600 shrink-0" />
              <span className="text-[11px] text-purple-600 font-medium">
                Department
              </span>
            </div>
            <p className="text-xs font-semibold text-slate-800 wrap-break-word">
              {department}
            </p>
          </div>
        </div>

        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
          Professional Details
        </h4>

        <table className="w-full text-sm">
          <tbody>
            <tr className="border-b border-slate-100">
              <td className="py-3 w-10">
                <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
                  <IconMail size={17} className="text-blue-600" />
                </div>
              </td>
              <td className="py-3 text-slate-500">Email</td>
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
              <td className="py-3 text-slate-500">Date of Birth</td>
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
              <td className="py-3 text-slate-500">Phone</td>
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
              <td className="py-3 text-slate-500">Address</td>
              <td className="py-3 text-right font-medium text-slate-700 wrap-break-word">
                {address}
              </td>
            </tr>

            <tr>
              <td className="py-3">
                <div className="w-8 h-8 rounded-lg bg-teal-50 flex items-center justify-center">
                  <IconLicense size={17} className="text-teal-600" />
                </div>
              </td>
              <td className="py-3 text-slate-500">License No.</td>
              <td className="py-3 text-right font-medium text-slate-700 break-all">
                {licenseNo}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="px-4 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <IconBriefcase size={16} className="text-teal-600" />
          <span className="text-xs text-slate-500">
            Total Experience
          </span>
        </div>
        <span className="text-xs font-bold text-teal-700">
          {totalExp}
        </span>
      </div>
    </div>
  );
};

export default DoctorCard;
