import { ActionIcon, Button, Fieldset,  NumberInput, SegmentedControl, Select,  TextInput } from "@mantine/core";
import {  medicineCategory, medicineType} from "../../../Data/Dropdown";
import {  IconEdit, IconLayoutGrid, IconSearch, IconTable} from "@tabler/icons-react";
import { useForm } from "@mantine/form";
import { errorNotifiction, successNotifiction } from "../../Utility/NotifictionUtil";
import { useEffect, useState } from "react";
import { DataTable, type DataTableFilterMeta } from "primereact/datatable";
import { Column } from "primereact/column";
import { FilterMatchMode } from "primereact/api";
import { addMedicine, getAll, updateMedicine } from "../../../Service/MedicineService";
import { Toolbar } from "primereact/toolbar";

import MedCard from "./MedCard";

type Medicine={
name:string;
medicineId?:number;
doses:string;
frequency:string;
duration:number;
route:string;
type:string;
instructions:string;
prescription?: number;
}

const Medicine = () => {
    // const dispatch=useDispatch();
    const[data, setData]=useState<any[]>([]);
    // const navigate=useNavigate();
    const[view, setView]=useState("table")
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
      id:null,
      name:'',
      dosage:'',
      category: '',
      type:'',
      manufacture:'',
      unitPrice:'',
    },

    validate: {
        name:(value)=>(value? null:"Name is required"),
        dosage:(value)=>(value? null:"Dosage is required"),
        category:(value)=>(value? null:"Category is required"),
        type:(value)=>(value? null:"Type is required"),
        manufacture:(value)=>(value? null:"Manufacture is required"),
        unitPrice:(value)=>(value? null:"Unitprice is required"),
       
    },
  });

  useEffect(()=>{
    fetchData();
  },[])

  const fetchData=()=>{
getAll().then((res)=>{
      
      setData(res);
    }).catch((err)=>{
      console.error("Error fetching reports ",err);
    })

  }

  const onEdit=(rowData:any)=>{
      setEdit(true);
      form.setValues({
        ...rowData,
        name:rowData.name,
        dosage:rowData.dosage,
        category:rowData.category,
        type:rowData.type,
        manufacture: rowData.manufacture,
        unitPrice:rowData.unitPrice
      })
  }

  const handleSubmit=(values: any)=>{
    let update=false;
    let method;
    if(values.id){
      update=true;
      method=updateMedicine;
    }else{
      method=addMedicine;
    }
   setLoading(true);
   method(values)
        .then((_res)=>{
          successNotifiction(`Medicine ${update ? "updated":"added"} successfully`);
          form.reset();
          setEdit(false);
        
          fetchData();
          
        })
        .catch((err)=>{
          console.error("Error creating report: ", err);
          errorNotifiction(err?.response?.data?.errorMessage || `Failed to ${update ? "updated":"added"} medicine`);
        }).finally(()=>{
          setLoading(false);
        })
  }

   const actionBodyTemplate = (rowData:any) => {
        return <div className='flex gap-2'>
            <ActionIcon onClick={()=>onEdit(rowData)}>
                <IconEdit size={20} stroke={1.5}/>
            </ActionIcon>
        
        </div>;
    };

    const startToolbarTemplate=()=>{
      return (
        <Button variant="filled" onClick={()=>setEdit(true)}>Add Medicine</Button>
      )
    }

    const rightToolbarTemplate = () => {
        return <div className="flex gap-5 items-center">
            <SegmentedControl
            value={view}
            color='primary'
            onChange={setView}
            data={[
                    { label: <IconTable/>, value: 'table' },
                    { label: <IconLayoutGrid/>, value: 'card' },
            ]}      
    />
        <TextInput leftSection={<IconSearch/>} value={globalFilterValue} onChange={onGlobalFilterChange} placeholder="Keyword Search" />
        </div>;
    };
    const cancel=()=>{
      form.reset();
      setEdit(false);
    }
    


  return (
      <div>
           {!edit? <div>
            <Toolbar className="mb-4 p-1!" start={startToolbarTemplate} end={rightToolbarTemplate}></Toolbar>
           
            {view=="table"?<DataTable  stripedRows value={data} size='small' paginator rows={10}
                                paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
                                rowsPerPageOptions={[10, 25, 50]} dataKey="id"
                                 filterDisplay="menu" globalFilterFields={['doctorName',  'notes',]}
                                emptyMessage="No appointment found." currentPageReportTemplate="Showing {first} to {last} of {totalRecords} entries">
                    
                    <Column field="name" header="Name" />
                    <Column field="dosage" header="Dosage" />
                    <Column field="stock" header="Stock" />
                    <Column field="category" header="Category"/>
                    <Column field="type" header="Type" />
                    <Column field="manufacture" header="Manufacture" />
                    <Column field="unitPrice" header="Unit Price (₹)" sortable />

                   <Column headerStyle={{textAlign:'center'}} bodyStyle={{textAlign:'center', overflow:'visible'}} body={actionBodyTemplate}/>
    
                  </DataTable>:
                  <div className="grid grid-cols-4 gap-5">
                    {
                      data?.map((appointment)=>(
                        <MedCard key={appointment.id} {...appointment} onEdit={()=>onEdit(appointment)}/>
                      ))
                    }
                  </div>}
                  </div>
        
    :<form onSubmit={form.onSubmit(handleSubmit)} className="grid gap-5">
      <Fieldset className="grid gap-5 grid-cols-2" legend={<span className="text-lg font-medium text-primary-500">Medicine Information</span>}>
       
     
        <TextInput {...form.getInputProps("name")}  label="Name" placeholder="Enter medicine name" withAsterisk/>
        <TextInput {...form.getInputProps("dosage")}  label="Dosage" placeholder="Enter dosage {50mg, 100mg, etc.}" />
        <Select {...form.getInputProps("category")} label="Category" placeholder="Select category" data={medicineCategory}/>
        <Select {...form.getInputProps("type")} label="Type" placeholder="Select type" data={medicineType}/>
        <TextInput {...form.getInputProps("manufacture")} label="Manufacture" placeholder="Enter manufacture" />
        <NumberInput  {...form.getInputProps("unitPrice")} clampBehavior="strict" min={0} label="Unit Price" placeholder="Enter unit price"/>
      </Fieldset>

  
      <div className="flex items-center gap-2 justify-center w-full">
        <Button loading={loading} type="submit" variant="filled" color="primary">{form.values?.id? "Update": "Add"} Medicine</Button>
        <Button loading={loading} onClick={cancel} type="submit" variant="filled" color="red">Cancel</Button>
      </div>
    </form>}
  </div>
  );
};

export default Medicine;
