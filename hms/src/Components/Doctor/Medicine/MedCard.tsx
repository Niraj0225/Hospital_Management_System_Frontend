import {
  IconPill,
  IconMedicineSyrup,
  IconStack2,
  IconCategory2,
  IconTags,
  IconCurrencyRupee,
} from "@tabler/icons-react";


const MedCard = ({
    id,
    name,
    dosage,
    stock,
    category,
    type,
  manufacture,
  unitPrice,
  onEdit,
}: any) => {
  
  return (
    <div onClick={onEdit} className="bg-white cursor-pointer rounded-xl border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-200 overflow-hidden">

      {/* Patient Details */}
      <div className="p-4" key={id}>
        <h4 className="text-xs font-bold text-primary-400 uppercase tracking-wider mb-3">
          Medicine Details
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
                {name} <span className="text-xs text-gray-400">{manufacture}</span>
              </td>
            </tr>

            <tr className="border-b border-slate-100">
              <td className="py-3">
                <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center">
                  <IconMedicineSyrup size={17} className="text-green-600" />
                </div>
              </td>
              <td className="py-3 text-slate-500">Dosage :</td>
              <td className="py-3 text-right font-medium text-slate-700">
                {dosage}
              </td>
            </tr>

            <tr className="border-b border-slate-100">
              <td className="py-3">
                <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center">
                  <IconStack2 size={17} className="text-orange-600" />
                </div>
              </td>
              <td className="py-3 text-slate-500">Stock :</td>
              <td className="py-3 text-right font-medium text-slate-700 wrap-break-word">
                {stock}
              </td>
            </tr>

            <tr>
              <td className="py-3">
                <div className="w-8 h-8 rounded-lg bg-teal-50 flex items-center justify-center">
                  <IconCategory2 size={17} className="text-teal-600" />
                </div>
              </td>
              <td className="py-3 text-slate-500">Category :</td>
              <td className="py-3 text-right font-medium text-slate-700">
                {category}
              </td>
            </tr>

            <tr className="border-b border-slate-100">
              <td className="py-3 w-10">
                <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
                  <IconTags size={17} className="text-blue-600" />
                </div>
              </td>
              <td className="py-3 text-slate-500">Type :</td>
              <td className="py-3 text-right font-medium text-slate-700 break-all">
               {type}
              </td>
            </tr>

            <tr className="border-b border-slate-100">
              <td className="py-3 w-10">
                <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
                  <IconCurrencyRupee size={17} className="text-blue-600" />
                </div>
              </td>
              <td className="py-3 text-slate-500">Unit Price :</td>
              <td className="py-3 text-right font-medium text-slate-700 break-all">
               {unitPrice}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

    
    </div>
  );
};

export default MedCard;

