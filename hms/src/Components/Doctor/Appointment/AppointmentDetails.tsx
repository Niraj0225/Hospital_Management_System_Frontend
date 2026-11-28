import {
  Avatar,
  Badge,
  Breadcrumbs,
  Card,
  Divider,
  Group,
  Stack,
  Text,
  Tabs,
} from "@mantine/core";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getAppointmentDetails } from "../../../Service/AppointmentService";
import {
  IconCalendarEvent,
  IconClipboardHeart,
  IconNotes,
  IconPhone,
  IconPill,
  IconStethoscope,
  IconUser,
} from "@tabler/icons-react";
import { formatDateWithTime } from "../../Utility/DateUtility";
import ApReport from "./ApReport";
import Prescription from "./Prescription";

const AppointmentDetails = () => {
  const { id } = useParams();
  const [appointment, setAppointment] = useState<any>({});
  useEffect(() => {
    getAppointmentDetails(id)
      .then((res) => {
        console.log("Appointment details ", res);
        setAppointment(res);
      })
      .catch((err) => {
        console.error("Error fetching appointment details ", err);
      });
  }, [id]);

  return (
    <div>
      <Breadcrumbs mb="md">
        <Link className="text-blue-700 hover:underline" to="/doctor/dashboard">
          Dashboard
        </Link>
        <Link
          className="text-blue-700 hover:underline"
          to="/doctor/appointments"
        >
          Appointments
        </Link>
        <Text className="text-primary-400">Details</Text>
      </Breadcrumbs>

      <div>
        <Card shadow="sm" padding="lg" radius="md" withBorder >
          <Group justify="space-between" mb="xs">
            <Group gap="sm">
              <Avatar
                size={45}
                src="/avatar.png"
                color="blue"
                radius="xl"
              ></Avatar>
              <div>
                <Text fw={600} size="md">
                  {appointment.patientName}
                </Text>
                <Text size="xs" c="dimmed">
                  Patient ID: {appointment.patientId}
                </Text>
              </div>
            </Group>
            <Badge variant="light">{appointment.status}</Badge>
          </Group>

          <Divider my="sm" />

          <Stack gap={6}>
            <Group gap="xs">
              <IconStethoscope size={16} />
              <Text size="sm">
                <b>Doctor : </b> {appointment.doctorName}
              </Text>
            </Group>

            <Group gap="xs">
              <IconCalendarEvent size={16} />
              <Text size="sm">
                <b>Date : </b>
                {formatDateWithTime(appointment.appointmentTime)}
              </Text>
            </Group>

            <Group gap="xs">
              <IconPhone size={16} />
              <Text size="sm">
                <b>Phone : </b>
                {appointment.phone}
              </Text>
            </Group>

            <Group gap="xs" align="flex-start">
              <IconUser size={16} style={{ marginTop: 2 }} />
              <Text size="sm">
                <b>Reason:</b> {appointment.reason}
              </Text>
            </Group>

            {appointment.notes && (
              <Group gap="xs" align="flex-start">
                <IconNotes size={16} style={{ marginTop: 2 }} />
                <Text size="sm" c="dimmed">
                  <b>Notes : </b>
                  {appointment.notes}
                </Text>
              </Group>
            )}
          </Stack>
        </Card>

         <Tabs my="md" variant="pills" defaultValue="medical">
      <Tabs.List>
        <Tabs.Tab value="medical" leftSection={<IconStethoscope size={20} />}>
          Medical Reports
        </Tabs.Tab>
        <Tabs.Tab value="prescription" leftSection={<IconPill size={20} />}>
          Prescription
        </Tabs.Tab>
        <Tabs.Tab value="report" leftSection={<IconClipboardHeart size={20} />}>
          Reports
        </Tabs.Tab>
      </Tabs.List>
<Divider my="sm" />
      <Tabs.Panel value="medical">
        Medical Reports
      </Tabs.Panel>

      <Tabs.Panel value="prescription">
        <Prescription appointment={appointment} />
      </Tabs.Panel>

      <Tabs.Panel value="report">
       <ApReport appointment={appointment}/>
      </Tabs.Panel>
    </Tabs>
      </div>
    </div>
  );
};

export default AppointmentDetails;
