import {Text, ActionIcon, Button, Card, CheckIcon, Divider, Fieldset,  Group,  LoadingOverlay,  Modal,  NumberInput, Select,  SimpleGrid,  Stack,  TextInput, type SelectProps, SegmentedControl } from "@mantine/core";
import {   IconEye, IconFileImport, IconLayoutGrid, IconPlus, IconSearch, IconTable, IconTrash} from "@tabler/icons-react";
import { useForm } from "@mantine/form";
import { spotlight, Spotlight, type SpotlightActionData } from '@mantine/Spotlight';
import { errorNotifiction, successNotifiction } from "../../Utility/NotifictionUtil";
import { useEffect, useState } from "react";
import { DataTable, type DataTableFilterMeta } from "primereact/datatable";
import { Column } from "primereact/column";
import { FilterMatchMode } from "primereact/api";
import {  getAll } from "../../../Service/MedicineService";
import { addSale, getAllSales, getAllSalesItems } from "../../../Service/SalesService";
import React from "react";
import { formatDate } from "../../Utility/DateUtility";
import { useDisclosure } from "@mantine/hooks";
import { MagnifyingGlassIcon } from "@phosphor-icons/react";
import { getAllPrescriptions, getMedicinesByPrescriptionId } from "../../../Service/AppointmentService";
import { freqMap } from "../../../Data/Dropdown";
import SaleCard from "./SaleCard";
import { Toolbar } from "primereact/toolbar";

interface saleItem{
 medicineId: string;
 quantity: number;
}


const Sales = () => {
    // const dispatch=useDispatch();
    const[data, setData]=useState<any[]>([]);
    const[medicine, setMedicine]=useState<any[]>([]);
    const[saleItems, setSaleItems]=useState<any[]>([]);
    const[actions, setActions]=useState<SpotlightActionData[]>([]);
    const[view,setView]=useState("table")
    const[opened,{open, close}]=useDisclosure(false)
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
        buyerName:'',
        buyerContact:'',
        saleItems:[
          {medicineId:'', quantity:0}
        ] as saleItem[],
    },

    validate: {
        saleItems:{
            medicineId:(value)=>(value? null:"Medicine is required"),
            quantity:(value)=>(value>0 ? null:"Quantity must be in positive"),
        }       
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

    getAllPrescriptions().then((res)=>{
      console.log(res)
        setActions(res.map((item:any)=>({
          id:String(item.id),
          label: item.patientName,
          description: `Prescription by Dr. ${item.doctorName} on ${formatDate(item.prescriptionDate)}`,
          onClick: ()=> handleImport(item),
        })))
  
    }).catch((err)=>{
      console.error("Error fetching all prescription ",err);
    })
    fetchData();
  },[])

  const handleImport=(item:any)=>{
      setLoading(true);
      getMedicinesByPrescriptionId(item.id).then((res)=>{
        setSaleItems(res);
        form.setValues({
          buyerName: item.patientName,
          saleItems: res.filter((x:any)=> x.medicineId !=null).map((x:any)=>({medicineId: String(x.medicineId), quantity:calculateQuantity(x.frequency, x.duration)}))
        })
        console.table(res);
      }).catch((err)=>{
      console.error("Error fetching prescription by id ",err);
    }).finally(()=>{
      setLoading(false);
    })
  }

  const calculateQuantity=(freq:string, duration:number)=>{
    const freqValue=freqMap[freq] || 0;
    return Math.ceil(freqValue * duration)
  }

//    const actions: SpotlightActionData[] = [
//   {
//     id: 'home',
//     label: 'Home',
//     description: 'Get to home page',
//     onClick: () => console.log('Home'),
//     leftSection: <HouseIcon size={24} />,
//   },
 
// ];


  const fetchData=()=>{
   getAllSales().then((res)=>{
      setData(res);
    //   console.log("Get All Sales data", res);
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

 

  const handleDetails=(rowData:any)=>{
    open();
    setLoading(true);
    getAllSalesItems(rowData.id).then((res)=>{
        setSaleItems(res);
        console.log("sale items data ",res);
    }).catch((err)=>{
        console.error("Error fetching sale item ", err);
    }).finally(()=>{
        setLoading(false);
    })
  }

  const handleSubmit=(values: any)=>{
    let flag=false;
   values.saleItems.forEach((item:any, index:number)=>{
    if(item.quantity > (medicineMap[item.medicineId]?.stock || 0)){
      flag=true;
      form.setFieldError(`saleItems.${index}.quantity`, 'Quantity exceed available stock');
    }
   })
   if(flag){
    errorNotifiction("Quantity exceed available stock");
    return;
   }
   const saleItems=values.saleItems.map((x:any)=>({...x, unitPrice: medicineMap[x.medicineId]?.unitPrice}));
   const totalAmount=saleItems.reduce((acc: number, item:any)=>acc + (item.unitPrice * item.quantity),0)
   setLoading(true);
   
   addSale({...values,saleItems, totalAmount})
        .then((_res)=>{
          successNotifiction(`Medicine sold successfully`);
          form.reset();
          setEdit(false);
        
          fetchData();
          
        })
        .catch((err)=>{
          console.error("Error creating sale: ", err);
          errorNotifiction(err?.response?.data?.errorMessage || `Failed to sold medicine`);
        }).finally(()=>{
          setLoading(false);
        })
  }

   const actionBodyTemplate = (rowData:any) => {
        return <div className='flex gap-2'>
            <ActionIcon onClick={()=> handleDetails(rowData)}>
                <IconEye size={20} stroke={1.5}/>
            </ActionIcon>
        
        </div>;
    };

     const startToolbarTemplate=()=>{
          return (
           <Button variant="filled" onClick={()=>setEdit(true)}>Sell Medicine</Button>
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
    
    const addMore=()=>{
        form.insertListItem('saleItems',{medicineId:'', quantity:0});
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
    
    // const statusBody=(rowData:any)=>{
    //     const isExpired=new Date(rowData.expireDate)<new Date();
    //     return <Badge color={isExpired ? "red": "green"}>{isExpired? "Expired":"Active"}
    //     </Badge>;
    // }

    const handleSpotlight=()=>{
      spotlight.open();
    }

  return (
    <div>
           {!edit? <div>

              <Toolbar className="mb-4 p-1!" start={startToolbarTemplate} end={rightToolbarTemplate}></Toolbar>
                      
               {view=="table"?<DataTable removableSort stripedRows value={data} size='small' paginator rows={10}
                                paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
                                rowsPerPageOptions={[10, 25, 50]} dataKey="id"
                                 filterDisplay="menu" globalFilterFields={['doctorName',  'notes',]}
                                emptyMessage="No appointment found." currentPageReportTemplate="Showing {first} to {last} of {totalRecords} entries">
                    
                    <Column field="buyerName" header="Buyer"/>
                    <Column field="buyerContact" header="Contact" />
                    {/* <Column field="prescription" header="Prescription"/> */}
                    <Column field="totalAmount" header="Total Amount" sortable 
                    body={(rowData) => (<span style={{ fontWeight: "bold" }}> ₹ {rowData.totalAmount} </span>)}/>
                    <Column field="saleDate" header="Sale Date" sortable body={rowDate=>formatDate(rowDate.saleDate)}/>
       

                   <Column headerStyle={{textAlign:'center'}} bodyStyle={{textAlign:'center', overflow:'visible'}} body={actionBodyTemplate}/>
    
                  </DataTable>:
                  <div className="grid grid-cols-4 gap-5">
                    {
                      data?.map((appointment)=>(
                        <SaleCard key={appointment.id} {...appointment} onEdit={()=>onEdit(appointment)}/>
                      ))
                    }
                  </div>}
                  </div>
        
            : <div>
              <div className="mb-5 flex items-center justify-between">
                <h3 className="text-xl text-primary-500 font-medium">Sell Medicine</h3>
                <Button variant="filled" leftSection={<IconFileImport/>} onClick={handleSpotlight}>Import Prescription</Button>
              </div>
               <form onSubmit={form.onSubmit(handleSubmit)} className="grid gap-5">
              <LoadingOverlay visible={loading}/>
                <Fieldset className="grid gap-5" legend={<span className="text-lg font-medium text-primary-500">Buyer Information</span>}> 
                    <div className="grid grid-cols-2 gap-5">
                        <TextInput withAsterisk label="Buyer Name" placeholder="Enter buyer name" {...form.getInputProps('buyerName')}/>
                        <NumberInput maxLength={10} withAsterisk label="Contact Number" placeholder="Enter contact number" {...form.getInputProps('buyerContact')}/>
                    </div> 
                </Fieldset>
                
                <Fieldset className="grid gap-5" legend={<span className="text-lg font-medium text-primary-500">Medicine Information</span>}>
                    <div className="grid gap-4 grid-cols-5" >
                        {
                            form.values.saleItems.map((item, index)=>(
                        <React.Fragment key={index}>
                            <div className="col-span-2">

                                <Select renderOption={renderSelectOption} {...form.getInputProps(`saleItems.${index}.medicineId`)} label="Medicine" placeholder="Select medicine" 
                                data={medicine.filter(x=> !form.values.saleItems.some((item1, idx)=>item1.medicineId==x.id && idx != index)).map(item=>({...item, value: "" + item.id, label:item.name}))}/>
                            </div>

                            <div className="col-span-2">

                                <NumberInput rightSectionWidth={80} rightSection={<div className="text-xs flex gap-1 text-black font-medium rounded-md bg-amber-500 p-1">Stock: {medicineMap[item.medicineId]?.stock}</div>}  {...form.getInputProps(`saleItems.${index}.quantity`)} clampBehavior="strict" min={0} max={medicineMap[item.medicineId]?.stock || 0} label="Quantity" placeholder="Enter quantity"/>
                            </div>

                            <div className="flex items-end justify-between">
                               {(item.quantity && item.medicineId) ? <div> Total :
                                 {item.quantity} X {medicineMap[item.medicineId]?.unitPrice} = {item.quantity *
                                medicineMap[item.medicineId]?.unitPrice} </div>: <div></div>}

                                <ActionIcon size="lg" color="red" onClick={()=>form.removeListItem('saleItems', index)}>
                                    <IconTrash size={16}/>
                                </ActionIcon>
                            </div>
                        </React.Fragment>
                            ))
                        }
                        
                    </div>
                    <div>
                        <Button onClick={addMore} variant="filled" leftSection={<IconPlus size={16}/>}>Add more </Button>    
                    </div>                

                </Fieldset>
           
  
                <div className="flex items-center gap-2 justify-center w-full">
                    <Button loading={loading} type="submit" variant="filled" color="primary">Sell Medicine</Button>
                    <Button loading={loading} onClick={cancel} type="submit" variant="filled" color="red">Cancel</Button>
                </div>
            </form></div>}

          <Modal opened={opened} onClose={close} title="Sold Medicines" centered>
                    {
                        saleItems?.map((data:any, index:number)=>(
                <Card key={index} withBorder radius="md" p="lg">
                <Stack gap="md">
                  <Group justify="space-between" align="flex-start">
                    <div>
                      <Text size="xs" c="dimmed">
                        MEDICINE NAME
                      </Text>
                      <Text fw={700} size="xl">
                        {medicineMap[data.medicineId]?.name} - {medicineMap[data.medicineId]?.dosage}
                        <span className="text-gray-600 text-xs">({medicineMap[data.medicineId]?.manufacture})</span>
                      </Text>
                        <Text size="sm" c="dimmed">{data.batchNo}</Text>    
                    </div>
                    
                  </Group>
        
                  <Divider />
        
                  <SimpleGrid cols={3} spacing="lg">
                    <div>
                      <Text size="xs" c="dimmed">
                        Quantity
                      </Text>
                      <Text fw={600}>{data.quantity}</Text>
                    </div>
        
                    <div>
                      <Text size="xs" c="dimmed">
                        Unit Price
                      </Text>
                      <Text fw={600}> {data.unitPrice}</Text>
                    </div>
        
                    <div>
                      <Text size="xs" c="dimmed">
                        Total
                      </Text>
                      <Text fw={600}>
                        ₹ {data.quantity * data.unitPrice} 
                      </Text>
                    </div>
        
                  </SimpleGrid>
        
                
        
                
                </Stack>
              </Card>
            ))
            }
            {
                saleItems.length===0 && (
                    <Text color='dimmed' size='sm' mt="md">
                        No Medicines Prescribed for this appointment.
                    </Text>
                )
            }
          </Modal>
          <Spotlight
            actions={actions}
            nothingFound="Nothing found..."
            highlightQuery
            searchProps={{
              leftSection: <MagnifyingGlassIcon size={20} />,
              placeholder: 'Search...',
            }}
          />
    </div>
  );
};

export default Sales;

