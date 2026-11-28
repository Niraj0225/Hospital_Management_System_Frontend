import { ActionIcon, Badge, Card, Divider, Group, Modal, SimpleGrid, Stack, TextInput, Text } from '@mantine/core';
import { IconEye, IconMedicineSyrup, IconSearch } from '@tabler/icons-react';
import { FilterMatchMode } from 'primereact/api';
import { Column } from 'primereact/column'
import { DataTable, type DataTableFilterMeta } from 'primereact/datatable'
import { useEffect, useState } from 'react'
import { getPrescriptionByPatientId } from '../../../Service/AppointmentService';
import { formatDate } from '../../Utility/DateUtility';
import { useNavigate } from 'react-router-dom';
import { useDisclosure } from '@mantine/hooks';

const Prescription = ({appointment}:any) => {
    const navigate=useNavigate();
    const [opened,{open, close}]=useDisclosure(false);
    const[data, setData]=useState<any[]>([]);
    const[medicineData, setMedicineData]=useState<any[]>([]);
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
    useEffect(() => {
      getPrescriptionByPatientId(appointment?.patientId)
      .then((res)=>{
        console.log("Prescription data ",res);
        setData(res);
      }).catch((err)=>{
        console.error("Error fetching prescriptions ", err);
      })
    }, [])

      const actionBodyTemplate = (rowData:any) => {
        return <div className='flex gap-2'>
            <ActionIcon onClick={()=>navigate("/doctor/appointments/" + rowData.appointmentId)}>
                <IconEye size={20} stroke={1.5}/>
            </ActionIcon>
                <ActionIcon color='blue' onClick={()=>handleMedicine(rowData.medicines)}>
                <IconMedicineSyrup size={20} stroke={1.5}/>
            </ActionIcon>
        
        </div>;
    };
    
    const handleMedicine=(medicine:any[])=>{
        open();
        setMedicineData(medicine);
    }

    const renderHeader = () => {
        return (
            <div className="flex flex-wrap gap-2 justify-end items-center">
             
                <TextInput leftSection={<IconSearch/>} fw={500} value={globalFilterValue} onChange={onGlobalFilterChange} placeholder="Keyword Search" />
              
            </div>
        );
    };
    const header=renderHeader
    // const filterAppointment:any[]=[]
  return (
    <div>
        <DataTable header={header} stripedRows value={data} size='small' paginator rows={10}
                            paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
                            rowsPerPageOptions={[10, 25, 50]} dataKey="id"
                             filterDisplay="menu" globalFilterFields={['doctorName',  'notes',]}
                            emptyMessage="No appointment found." currentPageReportTemplate="Showing {first} to {last} of {totalRecords} entries">
                
                <Column field="doctorName" header="Doctor" />
                <Column field="prescriptionDate" header="Prescription Date" sortable body={(rowData)=>formatDate(rowData.prescriptionDate)} />
                <Column field="medicine" header="Medicines" sortable  body={(rowData)=>rowData.medicines?.length ?? 0}/>
                <Column field="notes" header="Notes" style={{ minWidth: '14rem' }} />
                <Column headerStyle={{ width: '5rem', textAlign: 'center' }} bodyStyle={{ textAlign: 'center', overflow: 'visible' }} body={actionBodyTemplate} />

        </DataTable>
        <Modal opened={opened} onClose={close} title="Medicines" centered>
            {
                medicineData?.map((medicine:any, index:number)=>(
        <Card key={index} withBorder radius="md" p="lg">
        <Stack gap="md">
          <Group justify="space-between" align="flex-start">
            <div>
              <Text size="xs" c="dimmed">
                MEDICINE NAME
              </Text>
              <Text fw={700} size="xl">
                {medicine.name}
              </Text>
            </div>

            <Badge color="blue" variant="light" size="lg">
              {medicine.type}
            </Badge>
          </Group>

          <Divider />

          <SimpleGrid cols={3} spacing="lg">
            <div>
              <Text size="xs" c="dimmed">
                Dosage
              </Text>
              <Text fw={600}>{medicine.doses}</Text>
            </div>

            <div>
              <Text size="xs" c="dimmed">
                Frequency
              </Text>
              <Text fw={600}>{medicine.frequency}</Text>
            </div>

            <div>
              <Text size="xs" c="dimmed">
                Duration
              </Text>
              <Text fw={600}>
                {medicine.duration} days
              </Text>
            </div>

            {/* <div>
              <Text size="xs" c="dimmed">
                Route
              </Text>
              <Text fw={600}>{medicine.route}</Text>
            </div> */}
          </SimpleGrid>

          <Divider />

          <div>
            <Text size="sm" c="dimmed" mb={6}>
              Instructions
            </Text>
            <Card bg="gray.0" radius="md" p="sm">
              <Text size="sm">
                {medicine.instructions}
              </Text>
            </Card>
          </div>

          <Divider />

          <SimpleGrid cols={2} spacing="sm">
            <div>
              <Text size="xs" c="dimmed">
                Medicine ID
              </Text>
              <Text size="sm">{medicine.medicineId}</Text>
            </div>

            <div>
              <Text size="xs" c="dimmed">
                Prescription ID
              </Text>
              <Text size="sm">{medicine.prescriptionId}</Text>
            </div>
          </SimpleGrid>
        </Stack>
      </Card>
    ))
    }
    {
        medicineData.length===0 && (
            <Text color='dimmed' size='sm' mt="md">
                No Medicines Prescribed for this appointment.
            </Text>
        )
    }
        </Modal>
    </div>
  )
}

export default Prescription