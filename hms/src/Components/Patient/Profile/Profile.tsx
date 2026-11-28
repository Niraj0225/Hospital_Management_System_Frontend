import { Avatar, Button, Divider, NumberInput, Select, Table, TextInput, Modal } from "@mantine/core"
import { IconEdit } from "@tabler/icons-react"
import { useEffect, useState } from "react"
import { useSelector } from "react-redux"
import { DateInput } from '@mantine/dates';
import { bloodGroup } from "../../../Data/Dropdown";
import { useDisclosure } from "@mantine/hooks";
import { getPatient, updatePatient } from "../../../Service/PatientProfileService";
import { formatDate } from "../../Utility/DateUtility";
import { useForm } from "@mantine/form";
import { errorNotifiction, successNotifiction } from "../../Utility/NotifictionUtil";
import { DropzoneButton } from "../../Dropzone/DropzoneButton";
import useProtectedImage from "../../Dropzone/useProtectedImage";

// const patient={
//   name:"john doe",
//   email:"jon@test.com",
//   dob:"2022-02-21",
//   phone:"+91 9876543210",
//   address:"132, main street, mumbai India",
//   aadharNo:"1234-5687-9520",
//   bloodGroup:"AB+"
// }

const Profile = () => {
const user=useSelector((state:any)=>state.user)
const [opened,{open, close}]=useDisclosure(false);
const [editMode, setEditMode]=useState(false);
const [profile, setProfile]=useState<any>({});

useEffect(() => {

  getPatient(user.profileId).then((data)=>{
    setProfile(data);

  }).catch((error)=>{
    console.log(error);
  })

}, [])

 const form = useForm({
    initialValues: {
      dob:'',
      profilePictureId:'',
      phone:'',
      address:'',
      aadhaarNo:'',
      bloodGroup:'',
    },
    validate: {
      dob:(value)=> !value ? "Date of birth is required":undefined,
      phone:(value)=> !value ? "Phone number is required":undefined,
      address:(value)=> !value ? "Address is required":undefined,
      aadhaarNo:(value)=> !value ? "Aadhar number is required":undefined,
      bloodGroup:(value)=> !value ? "Blood group is required":undefined,
    },
  });

  const handleEdit=()=>{
    form.setValues({...profile, dob: profile.dob ? new Date(profile.dob):undefined})
    setEditMode(true);
  }

  const handleSubmit=(e:any)=>{
    e.preventDefault();
    let values=form.getValues();
    console.log(values);
    form.validate();
    if(!form.isValid()) return;
    updatePatient({...profile,...values}).then((data)=>{
      successNotifiction("Profile updated successfully");
      setProfile({...data, ...values});
      setEditMode(false);
    }).catch((error)=>{
      errorNotifiction(error.response.data.errorMessage);
    })
  }
  const url= useProtectedImage(profile.profilePictureId);
  return (
    <div className="p-10">
        <div className="flex justify-between items-start">
          <div className="flex gap-5 items-center">
            <div className="flex flex-col items-center gap-3">
               <Avatar variant="filled" src={url} size={150} alt="it's me"/>
                {editMode&&<Button size="sm" onClick={open} variant="filled">Upload</Button>}
      
            </div>
              <div className="flex flex-col gap-3">
                <div className="text-3xl font-medium text-neutral-900">{user.name}</div>
                <div className="text-xl text-neutral-700">{user.email}</div>
                  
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
                    <Table.Td className="text-xl">{formatDate(profile.dob)?? '-'}</Table.Td>  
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
                    <Table.Td className="font-semibold text-xl">Aadhar No</Table.Td>
                       {editMode?<Table.Td className="text-xl"> <NumberInput {...form.getInputProps("aadhaarNo")} maxLength={12} clampBehavior="strict" placeholder="Aadhar number"/></Table.Td> 
                      :
                    <Table.Td className="text-xl">{profile.aadhaarNo ?? '-'}</Table.Td>  
                     }
                  </Table.Tr>
                   <Table.Tr>
                    <Table.Td className="font-semibold text-xl">Blood Group</Table.Td>
                       {editMode?<Table.Td className="text-xl"> <Select {...form.getInputProps("bloodGroup")} placeholder="Blood group" data={bloodGroup}  /></Table.Td> 
                      :
                    <Table.Td className="text-xl">{profile.bloodGroup ?? '-'}</Table.Td>  
                     }
                  </Table.Tr>
                </Table.Tbody>
              </Table>
          </div>
        </div>
        <Modal centered opened={opened} onClose={close} title={<span className="text-xl font-medium">Upload Profile Picture</span>}>
                <DropzoneButton close={close} form={form} id="profilePictureId"/>
        </Modal>

    </div>
  )
}

export default Profile