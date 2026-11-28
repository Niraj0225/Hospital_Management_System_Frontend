import {
  IconPill,
  IconStack2,
  IconCategory2,
  IconCalendar,
  IconBarcode,
  IconCalculator,
} from "@tabler/icons-react";
import { formatDate } from "../../Utility/DateUtility";


const InvCard = ({
    id,
    medicineId,
    quantity,
    initialQuantity,
    status,
    batchNo,
  expireDate,
  medicineMap,
  onEdit,
}: any) => {
  
  return (
    <div onClick={onEdit} className="bg-white cursor-pointer rounded-xl border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-200 overflow-hidden">

      {/* Patient Details */}
      <div className="p-4" key={id}>
        <h4 className="text-xs font-bold text-primary-400 uppercase tracking-wider mb-3">
          Inventory Details
        </h4>

        <table className="w-full text-sm">
          <tbody>
            <tr className="border-b border-slate-100">
              <td className="py-3">
                <div className="w-8 h-8 rounded-lg bg-purple-50 flex items-center justify-center">
                  <IconPill size={17} className="text-purple-600" />
                </div>
              </td>
              <td className="py-3 text-slate-500">Medicine Name :</td>
              <td className="py-3 text-right font-medium text-slate-700 flex flex-col justify-center">
                {medicineMap[medicineId]?.name} <span className="text-xs text-gray-400">{medicineMap[medicineId]?.manufacture}</span>
              </td>
            </tr>

            <tr className="border-b border-slate-100">
              <td className="py-3">
                <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center">
                  <IconBarcode size={17} className="text-green-600" />
                </div>
              </td>
              <td className="py-3 text-slate-500">Batch No. :</td>
              <td className="py-3 text-right font-medium text-slate-700">
                {batchNo}
              </td>
            </tr>

            <tr className="border-b border-slate-100">
              <td className="py-3">
                <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center">
                  <IconCalculator size={17} className="text-orange-600" />
                </div>
              </td>
              <td className="py-3 text-slate-500">Initial Quantity :</td>
              <td className="py-3 text-right font-medium text-slate-700 wrap-break-word">
                {initialQuantity}
              </td>
            </tr>

            <tr>
              <td className="py-3">
                <div className="w-8 h-8 rounded-lg bg-teal-50 flex items-center justify-center">
                  <IconCategory2 size={17} className="text-teal-600" />
                </div>
              </td>
              <td className="py-3 text-slate-500">Status :</td>
              <td className="py-3 text-right font-medium text-slate-700">
                {status}
              </td>
            </tr>

            <tr className="border-b border-slate-100">
              <td className="py-3 w-10">
                <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
                  <IconCalendar size={17} className="text-blue-600" />
                </div>
              </td>
              <td className="py-3 text-slate-500">Expire Date :</td>
              <td className="py-3 text-right font-medium text-slate-700 break-all">
               {formatDate(expireDate)}
              </td>
            </tr>

            <tr className="border-b border-slate-100">
              <td className="py-3 w-10">
                <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
                  <IconStack2 size={17} className="text-blue-600" />
                </div>
              </td>
              <td className="py-3 text-slate-500">Quantity :</td>
              <td className="py-3 text-right font-medium text-slate-700 break-all">
               {quantity}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

    
    </div>
  );
};

export default InvCard;


