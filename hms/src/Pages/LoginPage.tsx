import {
  Anchor,
  Button,
  Paper,
  PasswordInput,
  Text,
  TextInput,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { IconArrowRight, IconHeartbeat } from "@tabler/icons-react";
import { loginUser } from "../Service/UserService";
import { errorNotifiction, successNotifiction } from "../Components/Utility/NotifictionUtil";
// import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useDispatch } from "react-redux";
import {jwtDecode} from "jwt-decode"
import { setJwt } from "../Slices/JwtSlices";
import { setUser } from "../Slices/UserSlices";

const LoginPage = () => {
  const dispatch=useDispatch();
  // const navigate=useNavigate();
  const [loading,setLoading]=useState(false);

  const form = useForm({
    initialValues: {
      email: "",
      password: "",
    },

    validate: {
      email: (value) =>
        /^\S+@\S+$/.test(value) ? null : "Enter a valid email address",

      password: (value) =>
        value.length < 6 ? "Password must be at least 6 characters" : null,
    },
  });

  const handleSubmit = (values: typeof form.values) => {
    setLoading(true);
    loginUser(values).then((_data)=>{
      // console.log("Jwt decode", jwtDecode(_data));
      successNotifiction("Login Success.");
      dispatch(setJwt(_data))
      dispatch(setUser(jwtDecode(_data)))

    }).catch((error)=>{
      errorNotifiction(error.response?.data.errorMessage)
    }).finally(()=>setLoading(false));
  };

  return (
    <div
      className="min-h-screen w-screen bg-cover bg-center bg-no-repeat flex items-center justify-center relative overflow-hidden px-4"
      style={{ backgroundImage: 'url("/bg.jpg")' }}
    >
      {/* Dark overlay */}
      <div />

      {/* ================= LOGO ================= */}
      <div className="absolute top-8 left-8 flex items-center gap-3 z-10">
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center"
          style={{
            backgroundColor: "#0f0f10",
            border: "1px solid rgba(255,255,255,0.15)",
          }}
        >
          <IconHeartbeat size={30} color="#ff8900" stroke={2} />
        </div>

        <div className="leading-tight">
          <Text fw={600} size="25px" className="tracking-wide text-white">
            HealthPulse
          </Text>

          <Text
            c="rgba(255,255,255,0.6)"
            size="11px"
            className="tracking-[0.15em] uppercase"
          >
            Patient care & health
          </Text>
        </div>
      </div>

      {/* ================= LOGIN ================= */}
      <div className="relative left-96 z-10 w-full max-w-112.5">
        <Paper
          radius="lg"
          p={32}
          style={{
            backgroundColor: "rgba(18,18,20,0.78)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.10)",
            boxShadow: "0 30px 70px -20px rgba(0,0,0,0.75)",
          }}
        >
          {/* Header */}
          <div className="mb-8">
            <Text c="white" fw={600} size="26px" className="tracking-tight">
              Welcome back
            </Text>

            <Text c="rgba(255,255,255,0.5)" size="sm" mt={5}>
              Sign in to check your vitals and refill schedule.
            </Text>
          </div>

          {/* Form */}
          <form onSubmit={form.onSubmit(handleSubmit)}>
            <TextInput
              label="Email"
              placeholder="you@example.com"
              size="md"
              radius="md"
              variant="unstyled"
              {...form.getInputProps("email")}
              styles={{
                label: {
                  color: "rgba(255,255,255,0.75)",
                  marginBottom: 8,
                  fontSize: 13,
                },
                input: {
                  height: 48,
                  paddingLeft: 14,
                  paddingRight: 14,
                  color: "white",
                  backgroundColor: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  borderRadius: 9,
                },
              }}
            />

            <PasswordInput
              label="Password"
              placeholder="Enter your password"
              size="md"
              radius="md"
              variant="unstyled"
              mt="lg"
              {...form.getInputProps("password")}
              styles={{
                label: {
                  color: "rgba(255,255,255,0.75)",
                  marginBottom: 8,
                  fontSize: 13,
                },

                // Outer wrapper
                input: {
                  height: 48,
                  padding: 0,
                  color: "white",
                  backgroundColor: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  borderRadius: 9,
                },

                // Actual password input
                innerInput: {
                  height: "100%",
                  paddingLeft: 14,
                  paddingRight: 45,
                  color: "white",
                  backgroundColor: "transparent",
                },

                visibilityToggle: {
                  color: "rgba(255,255,255,0.6)",
                  backgroundColor: "transparent",
                },
              }}
            />

            {/* Forgot password */}
            <div className="flex justify-end mt-3">
              <Anchor href="#" size="xs" fw={500} style={{ color: "#f5a524" }}>
                Forgot password?
              </Anchor>
            </div>

            {/* Login */}
            <Button
            loading={loading}
              type="submit"
              fullWidth
              size="md"
              radius="md"
              mt="xl"
              rightSection={<IconArrowRight size={17} />}
              styles={{
                root: {
                  height: 48,
                  backgroundColor: "#ff8900",
                  color: "#111",
                  fontWeight: 600,
                  border: "none",
                  transition: "all 150ms ease",
                },
              }}
            >
              Login
            </Button>
          </form>

          {/* Register */}
          <Text ta="center" size="xs" mt="xl" c="rgba(255,255,255,0.45)">
            Don't have an account?{" "}
            <Anchor href="/register" fw={600} style={{ color: "#f5a524" }}>
              Create account
            </Anchor>
          </Text>
        </Paper>

        {/* Security message */}
        <Text ta="center" size="xs" mt="md" c="rgba(255,255,255,0.35)">
          Your information is secure and encrypted
        </Text>
      </div>
    </div>
  );
};

export default LoginPage;
