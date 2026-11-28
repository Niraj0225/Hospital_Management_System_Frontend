import { Avatar, Button, Divider, NumberInput, Select, Table, Modal, TextInput } from "@mantine/core"
import { IconEdit } from "@tabler/icons-react"
import { useEffect, useState } from "react"
import { useSelector } from "react-redux"
import { DateInput } from '@mantine/dates';
import { doctorDepartment, doctorSpeclization } from "../../../Data/Dropdown";
import { useDisclosure } from "@mantine/hooks";
import { getDoctor, updateDoctor } from "../../../Service/DoctorProfileService";
import { useForm } from "@mantine/form";
import { errorNotifiction, successNotifiction } from "../../Utility/NotifictionUtil";
import { formatDate } from "../../Utility/DateUtility";

const doctor = {
  name: "Dr. John Smith",
  email: "john.smith@example.com",
  dob: "2022-02-21",
  phone: "+91 9876543210",
  address:"Main road ndb",
  licenseNo: "MED123456",
  specialization: "Cardiologist",
  department: "Cardiology",
  totalExp: 12
};

const Profile = () => {
const user=useSelector((state:any)=>state.user)
const [opened,{open, close}]=useDisclosure(false);
const [editMode, setEditMode]=useState(false);
const [profile, setProfile]=useState<any>({});

useEffect(() => {

  getDoctor(user.profileId).then((data)=>{
    setProfile({...data});

  }).catch((error)=>{
    console.log(error);
  })

}, [])

 const form = useForm({
    initialValues: {
      dob:'',
      phone:'',
      address:'',
      licenseNo:'',
      specialization:'',
      department:'',
      totalExp:'',
    },
    validate: {
      dob:(value)=> !value ? "Date of birth is required":undefined,
      phone:(value)=> !value ? "Phone number is required":undefined,
      address:(value)=> !value ? "Address is required":undefined,
      licenseNo:(value)=> !value ? "license number is required":undefined,
      
    },
  });

  const handleEdit=()=>{
    form.setValues({...profile, dob: profile.dob? new Date(profile.dob): undefined})
    setEditMode(true);
  }

  const handleSubmit=(e:any)=>{
    e.preventDefault();
    let values=form.getValues();
    // console.log(values);
    form.validate();
    if(!form.isValid()) return;
    updateDoctor({...profile,...values}).then((data)=>{
      successNotifiction("Profile updated successfully");
      setProfile({...data, ...values});
      setEditMode(false);
    }).catch((error)=>{
      errorNotifiction(error.response.data.errorMessage);
    })
  }

  return (
    <div className="p-10">
        <div className="flex justify-between items-start">
          <div className="flex gap-5 items-center">
            <div className="flex flex-col items-center gap-3">
               <Avatar variant="filled" src="/avatar.png" size={150} alt="it's me"/>
                {editMode&&<Button size="sm" onClick={open} variant="filled">Upload</Button>}
            </div>
              <div className="flex flex-col gap-3">
                <div className="text-3xl font-medium text-neutral-900">{doctor.name}</div>
                <div className="text-xl text-neutral-700">{doctor.email}</div>
                  
              </div>
          </div>
         {!editMode?<Button onClick={handleEdit} variant="filled" leftSection={<IconEdit/>}>Edit</Button>:
          <Button onClick={handleSubmit} type="submit" variant="filled">Submit</Button>}
        </div>
        <Divider my="xl"/>
        <div>
          <div className="text-2xl font-medium mb-5 text-neutral-900">Personal Information</div>
          <div className="flex gap-10">
              <Table striped stripedColor="gray.5" verticalSpacing="md" withRowBorders={false}>
                <Table.Tbody>
                        <Table.Tr>
                    <Table.Td className="font-semibold text-xl">Date of Birth</Table.Td>
                      {editMode?<Table.Td className="text-xl"> <DateInput {...form.getInputProps("dob")} placeholder="Date of birth"/></Table.Td> 
                      :
                    <Table.Td className="text-xl">{formatDate(profile.dob) ?? '-'}</Table.Td>  
                     }
                  </Table.Tr>
                  <Table.Tr>
                    <Table.Td className="font-semibold text-xl">Phone Number</Table.Td>
                      {editMode?<Table.Td className="text-xl"> 
                        <NumberInput {...form.getInputProps("phone")} maxLength={10} clampBehavior="strict" placeholder="Phone number"/></Table.Td> 
                      :
                    <Table.Td className="text-xl">{profile.phone ?? '-'}</Table.Td>  
                     }
                  </Table.Tr>
                  <Table.Tr>
                    <Table.Td className="font-semibold text-xl">Address</Table.Td>
                       {editMode?<Table.Td className="text-xl"> <TextInput {...form.getInputProps("address")} placeholder=""/></Table.Td> 
                      :
                    <Table.Td className="text-xl">{profile.address ?? '-'}</Table.Td>  
                     }
                  </Table.Tr>

                   <Table.Tr>
                    <Table.Td className="font-semibold text-xl">License No</Table.Td>
                       {editMode?<Table.Td className="text-xl"> <TextInput {...form.getInputProps("licenseNo")} placeholder="license No"/></Table.Td> 
                      :
                    <Table.Td className="text-xl">{profile.licenseNo ?? '-'}</Table.Td>  
                     }
                  </Table.Tr> 
                   <Table.Tr>
                    <Table.Td className="font-semibold text-xl">Specialization</Table.Td>
                       {editMode?<Table.Td className="text-xl"> <Select {...form.getInputProps("specialization")} placeholder="Specialization" data={doctorSpeclization}  /></Table.Td> 
                      :
                    <Table.Td className="text-xl">{profile.specialization ?? '-'}</Table.Td>  
                     }
                  </Table.Tr>
                   <Table.Tr>
                    <Table.Td className="font-semibold text-xl">Departments</Table.Td>
                       {editMode?<Table.Td className="text-xl"> <Select {...form.getInputProps("department")} placeholder="Departments" data={doctorDepartment}  /></Table.Td> 
                      :
                    <Table.Td className="text-xl">{profile.department ?? '-'}</Table.Td>  
                     }
                  </Table.Tr>
                    <Table.Tr>
                    <Table.Td className="font-semibold text-xl">Total Experience</Table.Td>
                       {editMode?<Table.Td className="text-xl"> 
                        <NumberInput {...form.getInputProps("totalExp")} maxLength={2} max={50} clampBehavior="strict" placeholder="Total experience"/></Table.Td> 
                      :
                    <Table.Td className="text-xl">{profile.totalExp ?? '-'} {profile.totalExp ? "years":""}</Table.Td>  
                     }
                  </Table.Tr>
                </Table.Tbody>
              </Table>
          </div>
        </div>
        <Modal centered opened={opened} onClose={close} title={<span className="text-xl font-medium">Upload Profile Picture</span>}>
       
        </Modal>

    </div>
  )
}

export default Profile