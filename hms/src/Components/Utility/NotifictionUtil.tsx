import { notifications } from "@mantine/notifications"
import { IconCheck } from "@tabler/icons-react"

const successNotifiction=(messsage:string)=>{
    notifications.show({
        title: "Success",
        message: messsage,
        color: 'teal',
        icon: <IconCheck />,
        withCloseButton: true,
        withBorder: true,
        className:"!border-green-500",

    })
}

const errorNotifiction=(messsage:string)=>{
    notifications.show({
        title: "Error",
        message: messsage,
        color: 'red',
        icon: <IconCheck />,
        withCloseButton: true,
        withBorder: true,
        className:"!border-red-500",

    })
}

export {successNotifiction, errorNotifiction}