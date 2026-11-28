import { ActionIcon, Badge, Button, CheckIcon, Fieldset,  Group,  NumberInput, SegmentedControl, Select,  TextInput, type SelectProps } from "@mantine/core";
import {  IconEdit, IconLayoutGrid, IconSearch, IconTable} from "@tabler/icons-react";
import { useForm } from "@mantine/form";
import { errorNotifiction, successNotifiction } from "../../Utility/NotifictionUtil";
import { useEffect, useState } from "react";
import { DataTable, type DataTableFilterMeta } from "primereact/datatable";
import { Column } from "primereact/column";
import { FilterMatchMode } from "primereact/api";
import {  getAll } from "../../../Service/MedicineService";
import { DateInput } from "@mantine/dates";
import { addStock, getAllStock, updateStock } from "../../../Service/InventoryService";
import { Toolbar } from "primereact/toolbar";
import InvCard from "./InvCard";



const Inventory = () => {
    // const dispatch=useDispatch();
    const[data, setData]=useState<any[]>([]);
    const[medicine, setMedicine]=useState<any[]>([]);
    const[view, setView]=useState("table");
    const[medicineMap, setMedicineMap]=useState<Record<string, any>>({})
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
      medicineId:'',
      batchNo:'',
      quantity: 0,
      expireDate:'',
  
    },

    validate: {
        medicineId:(value)=>(value? null:"Medicine is required"),
        batchNo:(value)=>(value? null:"Batch number is required"),
        quantity:(value)=>(value>0 ? null:"Quantity must be in positive"),
        expireDate:(value)=>(value? null:"Expire date is required"),
  
       
    },
  });

  useEffect(()=>{
      getAll().then((res)=>{
      setMedicine(res);
      setMedicineMap(res.reduce((acc:any, item:any)=>{
        acc[item.id]=item;
        return acc;
      }, {}))
    }).catch((err)=>{
      console.error("Error fetching reports ",err);
    })
    fetchData();
  },[])

  const fetchData=()=>{
   getAllStock().then((res)=>{
      
      setData(res);
    }).catch((err)=>{
      console.error("Error fetching reports ",err);
    })

  }

  const onEdit=(rowData:any)=>{
      setEdit(true);
      form.setValues({
        ...rowData,
        medicineId:String(rowData.medicineId),
        batchNo:rowData.batchNo,
        quantity:rowData.quantity,
        expireDate:new Date(rowData.expireDate)
      })
  }

  const handleSubmit=(values: any)=>{
    let update=false;
    let method;
    if(values.id){
      update=true;
      method=updateStock;
    }else{
      method=addStock;
    }
   setLoading(true);
   console.log("update stock values",values);
   method(values)
        .then((_res)=>{
          successNotifiction(`Stock ${update ? "updated":"added"} successfully`);
          form.reset();
          setEdit(false);
        
          fetchData();
          
        })
        .catch((err)=>{
          console.error("Error creating report: ", err);
          errorNotifiction(err?.response?.data?.errorMessage || `Failed to ${update ? "updated":"added"} stock`);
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
       <Button variant="filled" onClick={()=>setEdit(true)}>Add Stock</Button>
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
        
    const renderSelectOption: SelectProps['renderOption'] = ({ option, checked }:any) => (
            <Group flex="1" gap="xs">
           <div className="flex gap-2 items-center">
             {option.label}
             {option?. manufacture && <span style={{marginLeft:'auto', fontSize:'0.8em', color:'gray'}}>{option.manufacture}</span>}
             </div> 
            {checked && <CheckIcon style={{ marginInlineStart: 'auto' }}/>}  
           
            </Group>
        );
    
    const statusBody=(rowData:any)=>{
        const isExpired=new Date(rowData.expireDate)<new Date();
        return <Badge color={isExpired ? "red": "green"}>{isExpired? "Expired":"Active"}
        </Badge>;
    }

  return (
      <div>
           {!edit?<div>
              <Toolbar className="mb-4 p-1!" start={startToolbarTemplate} end={rightToolbarTemplate}></Toolbar>
            
            {view=="table"? <DataTable stripedRows value={data} size='small' paginator rows={10}
                                paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
                                rowsPerPageOptions={[10, 25, 50]} dataKey="id"
                                 filterDisplay="menu" globalFilterFields={['doctorName',  'notes',]}
                                emptyMessage="No appointment found." currentPageReportTemplate="Showing {first} to {last} of {totalRecords} entries">
                    
                    <Column field="name" header="Medicine" body={(rowData)=> <span className="flex gap-3 items-center"> 
                        {medicineMap["" + rowData.medicineId]?.name} <span className="text-xs text-gray-600">
                        {medicineMap["" + rowData.medicineId]?.manufacture}</span></span>}/>
                    <Column field="batchNo" header="Batch No." />
                    <Column field="initialQuantity" header="Quantity"/>
                    <Column field="quantity" header="Remaining Quantity" />
                    <Column field="expireDate" header="Expire Date" />
                    <Column field="status" header="Status" body={statusBody}/>

                   <Column headerStyle={{textAlign:'center'}} bodyStyle={{textAlign:'center', overflow:'visible'}} body={actionBodyTemplate}/>
    
                  </DataTable>:
                  <div className="grid grid-cols-4 gap-5">
                    {
                      data?.map((appointment)=>(
                        <InvCard key={appointment.id} {...appointment} medicineMap={medicineMap} onEdit={()=>onEdit(appointment)}/>
                      ))
                    }
                  </div>}
                  </div>
        
    :<form onSubmit={form.onSubmit(handleSubmit)} className="grid gap-5">
      <Fieldset className="grid gap-5 grid-cols-2" legend={<span className="text-lg font-medium text-primary-500">Medicine Information</span>}>
        <Select renderOption={renderSelectOption} {...form.getInputProps("medicineId")} label="Medicine" placeholder="Select medicine" 
        data={medicine.map(item=>({...item, value: "" + item.id, label:item.name}))}/>
     
        <TextInput {...form.getInputProps("batchNo")}  label="Batch No." placeholder="Enter batch number" withAsterisk/>
        <NumberInput  {...form.getInputProps("quantity")} clampBehavior="strict" min={0} label="Quantity" placeholder="Enter quantity"/>
       <DateInput  {...form.getInputProps("expireDate")} minDate={new Date()} label="Expire Date" placeholder="Enter expire date" withAsterisk/>
      </Fieldset>

  
      <div className="flex items-center gap-2 justify-center w-full">
        <Button loading={loading} type="submit" variant="filled" color="primary">{form.values?.id? "Update": "Add"} Stock</Button>
        <Button loading={loading} onClick={cancel} type="submit" variant="filled" color="red">Cancel</Button>
      </div>
    </form>}
  </div>
  );
};

export default Inventory;

