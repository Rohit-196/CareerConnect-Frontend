import { useEffect, useState } from "react";
import { Loader2, UserRound } from "lucide-react";

import axios from "axios";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import AuthLayout from "@/components/Auth/AuthLayout";
import RoleSelector from "@/components/Auth/RoleSelector";
import TextField from "@/components/Auth/TextField";
import PasswordField from "@/components/Auth/PasswordField";
import { toast } from "sonner";
import { USER_API_END_POINT } from "../utils/constant";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setLoading } from "../../redux/authSlice";

const PANEL_COPY = {
  student: {
    heading: "Start your search today.",
    points: [
      "Build one profile and reuse it for every application",
      "Track the status of each job you apply to",
      "Search openings by role, skill or city",
    ],
  },
  recruiter: {
    heading: "Start hiring from one place.",
    points: [
      "Add your company and post openings",
      "See every applicant for each job",
      "Update applicant status as you go",
    ],
  },
};

const EMAIL_PATTERN = /^\S+@\S+\.\S+$/;
const MAX_PHOTO_BYTES = 5 * 1024 * 1024;

const Signup = () => {
  const [profilePreview, setProfilePreview] = useState(null);
  const [role, setRole] = useState("student");
  const [errors, setErrors] = useState({});

  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    phoneNumber: "",
    password: "",
    role: "student",
    file: null,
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

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      if (file.size > MAX_PHOTO_BYTES) {
        setErrors((prev) => ({
          ...prev,
          file: "That photo is over 5MB. Choose a smaller one.",
        }));
        e.target.value = "";
        return;
      }

      setErrors((prev) => ({ ...prev, file: undefined }));

      setFormData((prev) => ({
        ...prev,
        file: file,
      }));

      if (profilePreview) URL.revokeObjectURL(profilePreview);
      setProfilePreview(URL.createObjectURL(file));
    }
  };

  const handleRoleChange = (selectedRole) => {
    setRole(selectedRole);

    setFormData((prev) => ({
      ...prev,
      role: selectedRole,
    }));
  };

  const validate = () => {
    const next = {};
    const email = formData.email.trim();
    const phoneDigits = formData.phoneNumber.replace(/[\s()+-]/g, "");

    if (!formData.fullname.trim()) next.fullname = "Enter your full name.";

    if (!email) next.email = "Enter your email address.";
    else if (!EMAIL_PATTERN.test(email))
      next.email = "Enter a valid email, like name@example.com.";

    if (!formData.phoneNumber.trim())
      next.phoneNumber = "Enter your phone number.";
    else if (!/^\d{10,15}$/.test(phoneDigits))
      next.phoneNumber = "Enter a valid phone number.";

    if (!formData.password) next.password = "Create a password.";
    else if (formData.password.length < 8)
      next.password = "Use at least 8 characters.";

    return next;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const nextErrors = validate();
    setErrors((prev) => ({ ...prev, ...nextErrors }));

    const firstInvalid = ["fullname", "email", "phoneNumber", "password"].find(
      (f) => nextErrors[f]
    );
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    const data = new FormData();
    data.append("fullname", formData.fullname);
    data.append("email", formData.email);
    data.append("phoneNumber", formData.phoneNumber);
    data.append("password", formData.password);
    data.append("role", role);
    data.append("file", formData.file);
    try {
      dispatch(setLoading(true));
      const res = await axios.post(`${USER_API_END_POINT}/register`, data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
        withCredentials: true,
      });
      if (res.data.success) {
        toast.success(res.data.message);
        navigate("/login");
      }
    } catch (error) {
      console.log(error.message);
      toast.error(
        error.response?.data?.message ||
          "Unable to create your account. Please try again."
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
    <AuthLayout panel={PANEL_COPY[role] || PANEL_COPY.student}>
      <h1 className="text-h2">Create your account</h1>
      <p className="mt-2 text-muted-foreground">
        It takes a minute. You can add the rest of your details later.
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
        <RoleSelector
          legend="I'm signing up as"
          value={role}
          onChange={handleRoleChange}
        />

        <TextField
          id="fullname"
          label="Full name"
          autoComplete="name"
          placeholder="Your full name"
          value={formData.fullname}
          onChange={handleChange}
          error={errors.fullname}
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

        <TextField
          id="phoneNumber"
          label="Phone number"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="e.g. 98765 43210"
          value={formData.phoneNumber}
          onChange={handleChange}
          error={errors.phoneNumber}
        />

        <PasswordField
          id="password"
          label="Password"
          autoComplete="new-password"
          placeholder="Create a password"
          hint="At least 8 characters."
          value={formData.password}
          onChange={handleChange}
          error={errors.password}
        />

        {/* Profile photo */}
        <div>
          <Label htmlFor="profile-photo">Profile photo</Label>

          <label className="mt-2 block cursor-pointer">
            <input
              id="profile-photo"
              type="file"
              name="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={handlePhotoChange}
              aria-describedby={errors.file ? "photo-error" : "photo-hint"}
              className="peer sr-only"
            />
            <span className="flex items-center gap-4 rounded-lg border border-dashed bg-card p-4 transition-colors duration-150 hover:border-primary peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ring">
              {profilePreview ? (
                <img
                  src={profilePreview}
                  alt="Your selected profile photo"
                  className="size-14 shrink-0 rounded-full object-cover"
                />
              ) : (
                <span className="grid size-14 shrink-0 place-items-center rounded-full bg-muted text-muted-foreground">
                  <UserRound className="size-6" aria-hidden="true" />
                </span>
              )}

              <span>
                <span className="block text-sm font-medium">
                  {profilePreview ? "Change photo" : "Upload a photo"}
                </span>
                <span
                  id="photo-hint"
                  className="mt-0.5 block text-xs text-muted-foreground"
                >
                  PNG, JPG or WebP, up to 5MB
                </span>
              </span>
            </span>
          </label>

          {errors.file && (
            <p id="photo-error" className="mt-1.5 text-sm text-destructive">
              {errors.file}
            </p>
          )}
        </div>

        <Button
          type="submit"
          disabled={loading}
          className="h-11 w-full text-base"
        >
          {loading ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              Creating account…
            </>
          ) : (
            "Create account"
          )}
        </Button>
      </form>

      <p className="mt-8 text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link
          to="/login"
          className="font-medium text-primary hover:underline hover:underline-offset-4"
        >
          Log in
        </Link>
      </p>
    </AuthLayout>
  );
};

export default Signup;