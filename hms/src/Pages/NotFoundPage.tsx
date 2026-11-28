import { Button, Text, Title } from "@mantine/core";
import { IconError404 } from "@tabler/icons-react";
import { useNavigate } from "react-router-dom";

const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <div className="h-screen w-screen flex flex-col items-center justify-center gap-4 text-center px-6">
      <IconError404 size={120} stroke={1.5} className="text-primary-500" />
      <Title order={1}>Page Not Found</Title>
      <Text c="dimmed" maw={420}>
        Jo page tum dhoond rahe ho woh exist nahi karta, ya hata diya gaya hai.
      </Text>
      <div className="flex gap-3 mt-2">
        <Button variant="default" onClick={() => navigate(-1)}>
          Go Back
        </Button>
        {/* <Button onClick={() => navigate("/")}>Go Home</Button> */}
      </div>
    </div>
  );
};

export default NotFoundPage;