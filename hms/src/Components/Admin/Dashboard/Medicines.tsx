import { ScrollArea } from '@mantine/core';
import { medicines } from '../../../Data/DashboardDate';
import { useEffect, useState } from 'react';
import { getAll } from '../../../Service/MedicineService';


const Medicines = () => {
    const[data, setData]=useState<any[]>(medicines)
    
 useEffect(()=>{
    fetchData();
  },[])

  const fetchData=()=>{
getAll().then((res)=>{
    //   console.log("medicine", res)
      setData(res);
    }).catch((err)=>{
      console.error("Error fetching reports ",err);
    })

  }

    const card=(app:any)=>{
       return <div className="w-115 p-3 mb-3 border rounded-xl flex justify-between border-l-4 border-green-500 shadow-md bg-green-100">
            <div>
                <div className="font-medium">{app.name}</div>
                <div className="text-xs text-gray-500">{app.manufacture}</div>
            </div>
             <div className='text-right'>
                <div className="font-medium">{app.dosage}</div>
                <div className="text-xs text-gray-500">Stock: {app.stock}</div>
            </div>
       
        </div>
    }
    
  return (
    <div className="p-3 rounded-xl bg-green-50 shadow-xl flex flex-col gap-3">
        <div className="text-xl font-semibold">Medicines</div>
        <div className="">
            <ScrollArea.Autosize mah={300} mx='auto'>
                {data.map((app)=>card(app))}
            </ScrollArea.Autosize>
        </div>
    </div>
  )
}

export default Medicines

