import {
  IconCalendar,
  IconUserHeart,
  IconPhone,
  IconCurrencyRupee,
} from "@tabler/icons-react";
import { formatDate } from "../../Utility/DateUtility";


const SaleCard = ({
    id,
 buyerContact,
 buyerName,
 totalAmount,
 saleDate,
 onView,
}: any) => {
  
  return (
    <div onClick={onView} className="bg-white cursor-pointer rounded-xl border border-slate-200 shadow-sm hover:shadow-lg hover:border-primary-600 transition-all duration-200 overflow-hidden">

      {/* Patient Details */}
      <div className="p-4" key={id}>
        <h4 className="text-xs font-bold text-primary-400 uppercase tracking-wider mb-3">
          Sales Details
        </h4>

        <table className="w-full text-sm">
          <tbody>
            <tr className="border-b border-slate-100">
              <td className="py-3">
                <div className="w-8 h-8 rounded-lg bg-purple-50 flex items-center justify-center">
                  <IconUserHeart size={17} className="text-purple-600" />
                </div>
              </td>
              <td className="py-3 text-slate-500">Buyer Name :</td>
              <td className="py-3 text-right font-medium text-slate-700 flex flex-col justify-center">
                {buyerName} 
              </td>
            </tr>

            <tr className="border-b border-slate-100">
              <td className="py-3">
                <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center">
                  <IconPhone size={17} className="text-green-600" />
                </div>
              </td>
              <td className="py-3 text-slate-500">Buyer Contact :</td>
              <td className="py-3 text-right font-medium text-slate-700">
                +91 {buyerContact}
              </td>
            </tr>

            <tr className="border-b border-slate-100">
              <td className="py-3">
                <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center">
                  <IconCurrencyRupee size={17} className="text-orange-600" />
                </div>
              </td>
              <td className="py-3 text-slate-500">Total Amount :</td>
              <td className="py-3 text-right font-medium text-slate-700 wrap-break-word">
                {totalAmount}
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
               {formatDate(saleDate)}
              </td>
            </tr>

           
          </tbody>
        </table>
      </div>

    
    </div>
  );
};

export default SaleCard;


