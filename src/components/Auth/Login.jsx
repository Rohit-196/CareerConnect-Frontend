import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import AuthLayout from "@/components/Auth/AuthLayout";
import RoleSelector from "@/components/Auth/RoleSelector";
import TextField from "@/components/Auth/TextField";
import PasswordField from "@/components/Auth/PasswordField";
import axios from "axios";
import { toast } from "sonner";
import { USER_API_END_POINT } from "../utils/constant";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setLoading, setUser } from "../../redux/authSlice";

const PANEL_COPY = {
  student: {
    heading: "Pick up where you left off.",
    points: [
      "See every application and where it stands",
      "Apply with the profile you've already built",
      "Search openings by role, skill or city",
    ],
  },
  recruiter: {
    heading: "Your hiring desk is ready.",
    points: [
      "Review applicants for each of your jobs",
      "Post and manage your job openings",
      "Keep your company details up to date",
    ],
  },
};

const EMAIL_PATTERN = /^\S+@\S+\.\S+$/;

const Login = () => {
  const [errors, setErrors] = useState({});

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    role: "student",
  });

  const { loading, user } = useSelector((store) => store.auth);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleRoleChange = (selectedRole) => {
    setFormData((prev) => ({
      ...prev,
      role: selectedRole,
    }));
  };

  const validate = () => {
    const next = {};
    const email = formData.email.trim();

    if (!email) next.email = "Enter your email address.";
    else if (!EMAIL_PATTERN.test(email))
      next.email = "Enter a valid email, like name@example.com.";

    if (!formData.password) next.password = "Enter your password.";

    return next;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const nextErrors = validate();
    setErrors(nextErrors);

    const firstInvalid = ["email", "password"].find((f) => nextErrors[f]);
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    try {
      dispatch(setLoading(true));
      const res = await axios.post(`${USER_API_END_POINT}/login`, formData, {
        headers: {
          "Content-Type": "application/json",
        },
        withCredentials: true,
      });
      if (res.data.success) {
        dispatch(setUser(res.data.user));
        navigate("/");
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error.message);
      toast.error(
        error.response?.data?.message || "Unable to log in. Please try again."
      );
    } finally {
      dispatch(setLoading(false));
    }
  };

  useEffect(() => {
    if (user) {
      navigate("/");
    }
  }, []);

  return (
    <AuthLayout panel={PANEL_COPY[formData.role] || PANEL_COPY.student}>
      <h1 className="text-h2">Log in to your account</h1>
      <p className="mt-2 text-muted-foreground">
        Welcome back. Enter your details to continue.
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-6">
        <RoleSelector
          legend="I'm logging in as"
          value={formData.role}
          onChange={handleRoleChange}
        />

        <TextField
          id="email"
          label="Email address"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={formData.email}
          onChange={handleChange}
          error={errors.email}
        />

        <PasswordField
          id="password"
          label="Password"
          autoComplete="current-password"
          placeholder="Enter your password"
          value={formData.password}
          onChange={handleChange}
          error={errors.password}
        />

        <Button
          type="submit"
          disabled={loading}
          className="h-11 w-full text-base"
        >
          {loading ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              Logging in…
            </>
          ) : (
            "Log in"
          )}
        </Button>
      </form>

      <p className="mt-8 text-sm text-muted-foreground">
        New to CareerConnect?{" "}
        <Link
          to="/signup"
          className="font-medium text-primary hover:underline hover:underline-offset-4"
        >
          Create an account
        </Link>
      </p>
    </AuthLayout>
  );
};

export default Login;