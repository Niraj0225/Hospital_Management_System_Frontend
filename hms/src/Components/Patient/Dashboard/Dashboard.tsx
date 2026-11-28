import Appointment from "./Appointment"
import DiseaseChart from "./DiseaseChart"
import Medication from "./Medication"
import Visitis from "./Visitis"
import Welcome from "./Welcome"

const Dashboard = () => {
  return (
    <div className="flex flex-col gap-5"> 
        <div className="grid grid-cols-2 gap-5">
            <Welcome/>
            <Visitis/>
        </div>
        <div className="grid grid-cols-3 gap-5">
            <DiseaseChart/>
            <Appointment/>
            <Medication/>
           
        </div>
    </div>
  )
}

export default Dashboard