import { useState, useEffect } from 'react';

import { FilterMatchMode, FilterOperator } from 'primereact/api';

import { DataTable } from 'primereact/datatable';
import type { DataTableFilterMeta } from 'primereact/datatable';

import { Column } from 'primereact/column';
import type { ColumnFilterElementTemplateOptions } from 'primereact/column';

import { Dropdown } from 'primereact/dropdown';
import type { DropdownChangeEvent } from 'primereact/dropdown';

import { Tag } from 'primereact/tag';
import { ActionIcon, Button, LoadingOverlay, Modal, Select, Textarea, TextInput, Text, SegmentedControl} from '@mantine/core';
import { IconEdit, IconLayoutGrid, IconPlus, IconSearch, IconTable, IconTrash } from '@tabler/icons-react';
import { useDisclosure } from '@mantine/hooks';
import { getDoctorDropdowns } from '../../../Service/DoctorProfileService';
import { DateTimePicker } from '@mantine/dates';
import { useForm } from '@mantine/form';
import { useSelector } from 'react-redux';
import { cancleAppointment, getAppointmentByPatient, scheduleAppointment } from '../../../Service/AppointmentService';
import { errorNotifiction, successNotifiction } from '../../Utility/NotifictionUtil';
import { formatDateWithTime, toLocalDateTime } from '../../Utility/DateUtility';
import { modals } from '@mantine/modals';
import { Toolbar } from 'primereact/toolbar';
import ApCard from './ApCard';



interface Country {
  name: string;
  code: string;
}

interface Representative {
  name: string;
  image: string;
}

interface Customer {
  id: number;
  name: string;
  country: Country;
  company: string;
  date: string | Date;
  status: string;
  verified: boolean;
  activity: number;
  representative: Representative;
  balance: number;
}

const Appointment=()=> {
    const [view, setView]=useState("table");
    const [opened,{ open , close }]= useDisclosure(false)
    const [loading, setLoading]= useState(false)  
    const [doctor,setDoctors]=useState<any[]>([])       
    const [tab,setTab]=useState<string>("Today")       
    const [appointment,setAppointment]=useState<any[]>([])
    const user=useSelector((state:any)=>state.user)
    const [filters, setFilters] = useState<DataTableFilterMeta>({
        global: { value: null, matchMode: FilterMatchMode.CONTAINS },
        doctorName: { operator: FilterOperator.AND, constraints: [{ value: null, matchMode: FilterMatchMode.STARTS_WITH }] },
        reason: { operator: FilterOperator.AND, constraints: [{ value: null, matchMode: FilterMatchMode.STARTS_WITH }] },
        notes: { operator: FilterOperator.AND, constraints: [{ value: null, matchMode: FilterMatchMode.STARTS_WITH }] },
        status: { value: null, matchMode: FilterMatchMode.IN },       
    });
    const [globalFilterValue, setGlobalFilterValue] = useState<string>('');
    
    const getSeverity = (status: string) => {
        switch (status) {
            case 'CANCELLED':
                return 'danger';

            case 'COMPLETED':
                return 'success';

            case 'SCHEDULED':
                return 'info';

            case 'negotiation':
                return 'warning';

            default:
                return null;
        }
    };

    useEffect(() => {
        fetchData();
    getDoctorDropdowns().then((data)=>{
        console.log(data);
        // console.log(user); 
        setDoctors(data.map((doctor:any)=>({
            value: "" + doctor.id,
            label: doctor.name
        })));
    }).catch((error)=>{
        console.error("Error fetching doctors: ", error);
    })

    }, []); // eslint-disable-line react-hooks/exhaustive-deps

    const fetchData=()=>{
              
    getAppointmentByPatient(user.profileId).then((data)=>{
        setAppointment(data)
    }).catch((error)=>{
        console.error("Error fetching appointments: ", error);
    })
    }

    const onGlobalFilterChange = (e: any) => {
        const value = e.target.value;
        let _filters:any = { ...filters };

        _filters['global'].value = value;

        setFilters(_filters);
        setGlobalFilterValue(value);
    };

     const form = useForm({
    initialValues: {
      doctorId: '',
      patientId: user.profileId,
      appointmentTime: new Date(),
      reason: '',
      notes: '',
      
    },

    validate: {
      doctorId: (value)=>!value? "Doctor is required":undefined,
      appointmentTime: (value)=>!value? "Appointment time is required":undefined,
      reason: (value)=>!value? "Reason for appointment is required":undefined,
    },
  });

    // const renderHeader = () => {
    //     return (
    //         <div className="flex flex-wrap gap-2 justify-between items-center">
    //            <Button leftSection={<IconPlus/>} onClick={open} variant="filled">Schedule Appointment</Button>
    //                 <TextInput leftSection={<IconSearch/>} value={globalFilterValue} onChange={onGlobalFilterChange} placeholder="Keyword Search" />
               
    //         </div>
    //     );
    // };



    const statusBodyTemplate = (rowData: Customer) => {
        return <Tag value={rowData.status} severity={getSeverity(rowData.status)} />;
    };

    const statusFilterTemplate = (options: ColumnFilterElementTemplateOptions) => {
        return <Dropdown value={options.value} onChange={(e: DropdownChangeEvent) => options.filterCallback(e.value, options.index)} itemTemplate={statusItemTemplate} placeholder="Select One" className="p-column-filter" showClear />;
    };

    const statusItemTemplate = (option: string) => {
        return <Tag value={option} severity={getSeverity(option)} />;
    };


    const actionBodyTemplate = (rowData:any) => {
        return <div className='flex gap-2'>
            <ActionIcon>
                <IconEdit size={20} stroke={1.5}/>
            </ActionIcon>
            <ActionIcon color='red' onClick={()=>handleDelete(rowData)}>
                <IconTrash size={20} stroke={1.5}/>
            </ActionIcon>
        </div>;
    };

const handleDelete=(rowData:any)=>{
  modals.openConfirmModal({
    title: <span className='text-xl font-semibold'>Are you sure ?</span>,
    centered:true,
    children: (
      <Text size="sm">
        Are you sure you want to delete this appointment? This action cannot be undone...
      </Text>
    ),
    labels: { confirm: 'Confirm', cancel: 'Cancel' },
    onConfirm: () => {
        
        cancleAppointment(rowData.id).then(()=>{
            successNotifiction("Appointment cancelled successfully");
            setAppointment(appointment.map((appointment)=>
            appointment.id !== rowData.id? {...appointment, status:"CANCELLED"}:appointment));
        }).catch((error)=>{
            errorNotifiction(error.response?.data?.errorMessage || "Failed to cancel appointment");
        })
    },
  });
    }
    // const header = renderHeader();

    const handleSubmit=(values:any)=>{
        const payload={
            ...values,
            doctorId:Number(values.doctorId),
            appointmentTime: toLocalDateTime(values.appointmentTime),
        }
        // console.log("appointment schedule with values",payload);
        setLoading(true);
        scheduleAppointment(payload).then((_data)=>{
            close();
            form.reset();
            fetchData();
            successNotifiction("Appointment Schedule successfully");
        }).catch((error)=>{
            errorNotifiction(error.response?.data?.errorMessage || "Failed to schedule appointment");
        }).finally(()=>{
            setLoading(false);
        })
        
    }

    const timeTemplate=(rowData:any)=>{
        return <span className='text-teal-600'>{formatDateWithTime(rowData.appointmentTime)}</span>
    }

    const leftToolbarTemplate = () => {
        return (
               <Button leftSection={<IconPlus/>} onClick={open} variant="filled">Schedule Appointment</Button>            
        );
    };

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

      const centerToolbarTemplate = () => {
        return  <SegmentedControl
      value={tab}
      variant='filled'
      color='primary'
      onChange={setTab}
      data={["Today", "Upcoming", "Past"]}
    />
    };

    const filterAppointment=appointment.filter((appointment)=>{
        const appointmentDate=new Date(appointment.appointmentTime);
        const today=new Date();
        today.setHours(0,0,0,0);
        const appointmentDay=new Date(appointmentDate);
        appointmentDay.setHours(0,0,0,0)
        if(tab==="Today"){
            return appointmentDay.getTime()===today.getTime();
        }
        else if(tab==="Upcoming"){
            return appointmentDay.getTime()>today.getTime();
        }
        else if(tab==="Past"){
            return appointmentDay.getTime() <today.getTime();
        }
        return true;
    })

    return (
        <div className="card">
            <Toolbar className="mb-4" start={leftToolbarTemplate} center={centerToolbarTemplate} end={rightToolbarTemplate}></Toolbar> 
       {view==="table"?   <DataTable stripedRows value={filterAppointment} size='small' paginator rows={10}
                    paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
                    rowsPerPageOptions={[10, 25, 50]} dataKey="id"
                    filters={filters} filterDisplay="menu" globalFilterFields={['doctorName', 'reason', 'notes', 'status']}
                    emptyMessage="No appointment found." currentPageReportTemplate="Showing {first} to {last} of {totalRecords} entries">
        
                <Column field="doctorName" header="Doctor" sortable filter filterPlaceholder="Search by name" style={{ minWidth: '14rem' }} />
                <Column field="appointmentTime" header="Appointment Time" sortable style={{ minWidth: '14rem' }} body={timeTemplate} />
                <Column field="reason" header="Reason" sortable filter filterPlaceholder="Search by name" style={{ minWidth: '14rem' }} />
                <Column field="notes" header="Notes" sortable filter filterPlaceholder="Search by name" style={{ minWidth: '14rem' }} />
                <Column field="status" header="Status" sortable filterMenuStyle={{ width: '14rem' }} style={{ minWidth: '12rem' }} body={statusBodyTemplate} filter filterElement={statusFilterTemplate} />

                <Column headerStyle={{ width: '5rem', textAlign: 'center' }} bodyStyle={{ textAlign: 'center', overflow: 'visible' }} body={actionBodyTemplate} />
            </DataTable> 
            : 
            <div className='grid grid-cols-4 gap-5'> 
                
                {
                    filterAppointment?.map((appointment)=>(<ApCard key={appointment.id} {...appointment}/>))
                }
            
            </div>
            }

            <Modal opened={opened} size="lg" onClose={close} title={<div className='text-xl font-semibold text-primary-500'>Schedule Appointment</div>} centered>
                 <LoadingOverlay visible={loading} zIndex={1000} overlayProps={{ radius: "sm", blur: 2 }} />
               
                <form onSubmit={form.onSubmit(handleSubmit)} className='grid grid-cols-1 gap-5'>
                    <Select {...form.getInputProps('doctorId')} withAsterisk data={doctor} label="Doctor" placeholder="Select Doctor"/>
                    <DateTimePicker minDate={new Date()} {...form.getInputProps('appointmentTime')} withAsterisk label="Appointment Time" placeholder="Appointment date and time" />
                    <TextInput {...form.getInputProps('reason')} withAsterisk label="Reason for Appointment" placeholder='Enter reason for appointment'/>
                    <Textarea {...form.getInputProps('notes')} label="Additional Notes" placeholder='Enter any additional notes'/>
                    <Button type='submit' variant='filled' fullWidth >Submit</Button>
                </form>

                
            </Modal>
        </div>
    );
}
        
export default Appointment

