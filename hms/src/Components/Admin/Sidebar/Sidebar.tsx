import { Avatar, Text } from "@mantine/core"
import { IconCalendarCheck, IconHeartbeat, IconLayoutGrid, IconPackage, IconPillFilled, IconReceiptRupee, IconUserPlus } from "@tabler/icons-react"
import { useSelector } from "react-redux"
import { NavLink } from "react-router-dom"

const links=[
    {name:"Dashboard", url:"/admin/dashboard", icon:<IconLayoutGrid stroke={1.5}/>},
    {name:"Patients", url:"/admin/patient", icon:<IconUserPlus stroke={1.5}/>},
    {name:"Doctors", url:"/admin/doctors", icon:<IconCalendarCheck stroke={1.5}/>},      
    {name:"Medicine", url:"/admin/medicine", icon:<IconPillFilled stroke={1.5}/>},      
    {name:"Inventory", url:"/admin/inventory", icon:<IconPackage stroke={1.5}/>},      
    {name:"Sales", url:"/admin/sales", icon:<IconReceiptRupee stroke={1.5}/>},      
]
const Sidebar = () => {
      const user=useSelector((state:any)=>state.user);
      console.log("user form doctor",user);
  return (
  <div className="flex">
    <div className="w-78"></div>
      <div className="w-78 fixed h-screen overflow-y-auto bg-dark flex flex-col gap-8 items-center ">
        <div className="fixed z-500 bg-dark py-2 text-primary-400 flex gap-1 items-center">
            <IconHeartbeat size={50} stroke={2.5} />
        <span className="font-semibold text-3xl">HealthPulse</span>
        </div>

        <div className="flex flex-col mt-20 gap-5">

        <div className="flex flex-col gap-2 items-center">
            <div className="p-1 bg-white rounded-full shadow-lg">
        <Avatar size={85} src="/avatar.png" alt="it's me" />
        </div>
        <span className="font-medium text-lg text-light">{user.name}</span>
        <Text c="dimmed" className="text-light" size="xs">{user.role}</Text>
        </div>

        <div className="flex flex-col gap-1">
            {
                links.map((link)=>{
                    return <NavLink to={link.url} key={link.url} className={({isActive})=>`flex items-center gap-3 w-full font-medium 
                    px-4 py-5 rounded-lg ${isActive?"bg-primary-400":"hover:bg-gray-100 hover:text-dark text-light"}`}>
                        {link.icon}
                        <span>{link.name}</span>
                    </NavLink>
                })
            }
        </div>
    </div>
    </div>
  </div>
  )
}

export default Sidebar