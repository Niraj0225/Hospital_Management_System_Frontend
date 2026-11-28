import { ActionIcon, Button, CheckIcon, Fieldset, Group, MultiSelect, NumberInput, Select, Textarea, TextInput, type SelectProps } from "@mantine/core";
import { medicationFrequency, medicineType, symptoms, Tests } from "../../../Data/Dropdown";
import {  IconSearch, IconTrash } from "@tabler/icons-react";
import { useForm } from "@mantine/form";
import { createAppointmentReport, getReportsByPatientId, isRecordsExists } from "../../../Service/AppointmentService";
import { errorNotifiction, successNotifiction } from "../../Utility/NotifictionUtil";
import { useEffect, useState } from "react";
import { DataTable, type DataTableFilterMeta } from "primereact/datatable";
import { Column } from "primereact/column";
import { FilterMatchMode } from "primereact/api";
import { formatDate } from "../../Utility/DateUtility";
import { getAll } from "../../../Service/MedicineService";

type Medicine={
name:string;
medicineId?: string | number | undefined;
dosage:string;
frequency:string;
duration:number;
route:string;
type:string;
instructions:string;
prescription?: number;
}

const ApReport = ({appointment}:any) => {
    // const dispatch=useDispatch();
    const[data, setData]=useState<any[]>([]);
    const[medicine, setMedicine]=useState<any[]>([]);
    const[medicineMap, setMedicineMap]=useState<Record<string, any>>({});
    // const navigate=useNavigate();
    const[allowAdd, setAllowAdd]=useState<boolean>(false);
    const[edit, setEdit]=useState<boolean>(false);
    const[loading,setLoading]=useState(false);
    const [filters, setFilters] = useState<DataTableFilterMeta>({
                global: { value: null, matchMode: FilterMatchMode.CONTAINS },
            });
       const [globalFilterValue, setGlobalFilterValue] = useState<string>('');
        const onGlobalFilterChange = (e: any) => {
            const value = e.target.value;
            let _filters:any = { ...filters };
    
            _filters['global'].value = value;
    
            setFilters(_filters);
            setGlobalFilterValue(value);
        };
        
    const form = useForm({
    initialValues: {
      symptoms:[],
      tests:[],
      diagnosis: '',
      referral:'',
      notes:'',
      prescription:{
        medicines:[] as Medicine[],
      }
    },

    validate: {
        symptoms:(value)=>(value.length>0? null:"Please select at least one symptoms"),
        diagnosis:(value)=>(value?.trim()? null:"Diagnosis is required"),
        prescription:{
          medicines:{
            name:value=>(value?.trim() ? null :'Medicine name is required'),
            dosage:value=>(value?.trim() ? null :'Doses is required'),
            frequency:value=>(value? null :'Frequency is required'),
            duration:value=>(value>0? null :'Duration must be greater than 0'),
            // route:value=>(value? null :'Route is required'),
            type:value=>(value? null :'Type is required'),
            instructions:value=>(value?.trim()? null:"Instruction are required"),

          }
        }
    },
  });

  useEffect(()=>{
        getAll().then((res)=>{
        setMedicine(res);
       console.table(res);
        setMedicineMap(res.reduce((acc:any, item:any)=>{
          acc[item.id]=item;
          
          return acc;
        }, {}))
      }).catch((err)=>{
        console.error("Error fetching reports ",err);
      })
    },[])
  
 

  const insertMedicine=()=>{
    form.insertListItem('prescription.medicines', {name:'', dosage:'', frequency:'', duration:0, route:'', type:'', instructions:''})
  }
  
  const removeMedicine=(index:number)=>{
    form.removeListItem('prescription.medicines', index);
  }

  useEffect(()=>{
    fetchData();
  },[appointment?.patientId, appointment.id])

  const fetchData=()=>{
getReportsByPatientId(appointment?.patientId).then((res)=>{
      
      setData(res);
    }).catch((err)=>{
      console.error("Error fetching reports ",err);
    })

    isRecordsExists(appointment.id).then((res)=>{
      setAllowAdd(!res);
     
    }).catch((err)=>{
      console.error("Error checking reports existence ",err);
      setAllowAdd(true);
    })
  }

    const renderSelectOption: SelectProps['renderOption'] = ({ option, checked }:any) => (
              <Group flex="1" gap="xs" wrap="nowrap">
             <div className="flex gap-2 items-center">
               {option.label}
               {option?. manufacture && (<span style={{marginLeft:'auto', fontSize:'0.8em', color:'gray'}}>{option.manufacture} - {option.dosage}</span>)}
               </div> 
              {checked && <CheckIcon size={14} style={{ marginInlineStart: 'auto' }}/>}  
             
              </Group>
          );
          

  const handleSubmit=(values: typeof form.values)=>{
  //  console.log("report all values: ", values);
   let data={
    ...values,
    doctorId:appointment.doctorId,
    patientId:appointment.patientId,
    appointmentId:appointment.id,
    prescription:{
        medicines:values.prescription.medicines.map(med=>({
          ...med, medicineId: med.medicineId === "OTHER" ? null : med.medicineId
        })),
        doctorId:appointment.doctorId,
        patientId:appointment.patientId,
        appointmentId:appointment.id,
    }
   }
   setLoading(true);
   createAppointmentReport(data)
        .then((_res)=>{
          successNotifiction("Report created successfully.");
          form.reset();
          setEdit(false);
          setAllowAdd(false);
          fetchData();
          // console.log("report created", res);
        })
        .catch((err)=>{
          console.error("Error creating report: ", err);
          errorNotifiction(err?.response?.data?.errorMessage || "Failed to create Report");
        }).finally(()=>{
          setLoading(false);
        })
  }

   const actionBodyTemplate = (_rowData:any) => {
        return <div className='flex gap-2'>
            {/* <ActionIcon onClick={()=>navigate("/doctor/appointments/" + rowData.appointmentId)}>
                <IconEye size={20} stroke={1.5}/>
            </ActionIcon> */}
        
        </div>;
    };

    const handleChangeMed=(medId: any, index: number)=>{
      
      if(medId && medId !== "OTHER"){
        form.setFieldValue(`prescription.medicines.${index}.medicineId`, medId);
        form.setFieldValue(`prescription.medicines.${index}.name`, medicineMap[medId]?.name || '');
        form.setFieldValue(`prescription.medicines.${index}.dosage`, medicineMap[medId]?.dosage || '');
        form.setFieldValue(`prescription.medicines.${index}.type`, medicineMap[medId]?.type || '');
      }
      else{
        form.setFieldValue(`prescription.medicines.${index}.medicineId`, "OTHER");
        form.setFieldValue(`prescription.medicines.${index}.name`, '');
        form.setFieldValue(`prescription.medicines.${index}.dosage`, '');
        form.setFieldValue(`prescription.medicines.${index}.type`, '');
      }
    }
    
    const renderHeader = () => {
        return (
            <div className="flex flex-wrap gap-2 justify-between items-center">
              {allowAdd&&<Button variant="filled" onClick={()=>setEdit(true)}>Add Report</Button>}
              <TextInput leftSection={<IconSearch/>} fw={500} value={globalFilterValue} onChange={onGlobalFilterChange} placeholder="Keyword Search" />
              
            </div>
        );
    };
    const header=renderHeader

  return (
      <div>
           {!edit? <DataTable header={header} stripedRows value={data} size='small' paginator rows={10}
                                paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
                                rowsPerPageOptions={[10, 25, 50]} dataKey="id"
                                 filterDisplay="menu" globalFilterFields={['doctorName',  'notes',]}
                                emptyMessage="No appointment found." currentPageReportTemplate="Showing {first} to {last} of {totalRecords} entries">
                    
                    <Column field="doctorName" header="Doctor" />
                    <Column field="diagnosis" header="Diagnosis" sortable />
                    <Column field="reportDate" header="Report Date" sortable body={(rowData)=>formatDate(rowData.followUpDate)} />
                    <Column field="notes" header="Notes" />
                    <Column headerStyle={{ width: '5rem', textAlign: 'center' }} bodyStyle={{ textAlign: 'center', overflow: 'visible' }} body={actionBodyTemplate} />
    
                  </DataTable>
        
    :<form onSubmit={form.onSubmit(handleSubmit)} className="grid gap-5">
      <Fieldset className="grid gap-5 grid-cols-2" legend={<span className="text-lg font-medium text-primary-500">Personal Information</span>}>
        <MultiSelect {...form.getInputProps("symptoms")} className="col-span-2" withAsterisk
         label="Symptoms"
         placeholder="Select Symptoms, One or More"
         data={symptoms}
        />
        <MultiSelect {...form.getInputProps("tests")}  className="col-span-2"
         label="Test"
         placeholder="Select Test, One or More"
         data={Tests}
        />
        <TextInput {...form.getInputProps("diagnosis")}  label="Diagnosis" placeholder="Enter diagnosis" withAsterisk/>
        <TextInput {...form.getInputProps("referral")}  label="Referral" placeholder="Enter referral" />

        <Textarea {...form.getInputProps("notes")} className="col-span-2" label="Notes" placeholder="Enter notes" />
      </Fieldset>

       <Fieldset className="grid gap-5" 
       legend={<span className="text-lg font-medium text-primary-500">Prescription</span>}>
        
      {
        form.values.prescription.medicines.map((med:Medicine, index:number)=>(

      
        <div key={index} className="grid gap-4 col-span-2 grid-cols-2">
          <div className="flex col-span-2 items-center gap-4">
            <h1 className="text-lg font-medium">Medicine {index + 1}</h1>
            <ActionIcon onClick={()=>removeMedicine(index)} variant="filled" color="red" size="lg" className="mb-2">
              <IconTrash/>
            </ActionIcon>
          </div>
          <Select renderOption={renderSelectOption} {...form.getInputProps(`prescription.medicines.${index}.medicineId`)} 
            label="Medicine" placeholder="Select medicine" onChange={(value:any)=> handleChangeMed(value,index)}
             data={[...medicine.filter((x:any)=>
              !form.values.prescription.medicines.some((item1:any, idx)=>item1.medicineId==x.id && idx != index)).map(item=>({...item, value: "" + item.id, label: item.name})), {label: "Other", value:"OTHER"}]} withAsterisk/>
                                   
        {med.medicineId == "OTHER" &&<TextInput {...form.getInputProps(`prescription.medicines.${index}.name`)} label="Medicine" placeholder="Enter medicine name" withAsterisk/>}
        <TextInput  {...form.getInputProps(`prescription.medicines.${index}.dosage`)} label="Doses" disabled={med.medicineId != "OTHER"} placeholder="Enter doses" withAsterisk />
        <Select {...form.getInputProps(`prescription.medicines.${index}.frequency`)} label="Frequency" placeholder="Select frequency" withAsterisk data={medicationFrequency} />
        <NumberInput {...form.getInputProps(`prescription.medicines.${index}.duration`)} label="Duration (days)" placeholder="Enter duration in days" withAsterisk />
        {/* <Select {...form.getInputProps(`prescription.medicines.${index}.route`)} label="Route" placeholder="Select route" withAsterisk data={["Oral","Intravenous", "Topical", "Inhalation"]} />   */}
        <Select {...form.getInputProps(`prescription.medicines.${index}.type`)}  disabled={med.medicineId != "OTHER"} label="Type" placeholder="Select type" withAsterisk data={medicineType} />  
        <TextInput {...form.getInputProps(`prescription.medicines.${index}.instructions`)} label="Instructions" placeholder="Enter instructions" withAsterisk/>
      </div>
        ))
      }
      <Button onClick={insertMedicine} variant="filled" color="blue" className="col-span-2">Add Medicine</Button>
      </Fieldset>
      <div className="flex items-center gap-2 justify-center w-full">
        <Button loading={loading} type="submit" variant="filled" color="primary">Submit Report</Button>
        <Button loading={loading} type="submit" variant="filled" color="red">Cancel</Button>
      </div>
    </form>}
  </div>
  );
};

export default ApReport;
