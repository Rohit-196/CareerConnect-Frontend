import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Label } from "./ui/label";
import { Button } from "./ui/button";
import TextField from "@/components/Auth/TextField";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { toast } from "sonner";
import { USER_API_END_POINT } from "./utils/constant";
import { Loader2, FileText } from "lucide-react";
import { setUser } from "../redux/authSlice";

const EMAIL_PATTERN = /^\S+@\S+\.\S+$/;

const UpdateDialog = ({ open, setOpen }) => {
  const dispatch = useDispatch();
  const { user } = useSelector((store) => store.auth);

  const [loading, setLoading] = useState(false);
  const [resumeFile, setResumeFile] = useState(null);
  const [errors, setErrors] = useState({});

  const [input, setInput] = useState({
    fullname: "",
    email: "",
    phoneNumber: "",
    bio: "",
    skills: "",
  });

  // Load the latest user details whenever the dialog opens.
  useEffect(() => {
    if (open && user) {
      setInput({
        fullname: user.fullname || "",
        email: user.email || "",
        phoneNumber: user.phoneNumber || "",
        bio: user.profile?.bio || "",
        skills: user.profile?.skills?.join(", ") || "",
      });

      setResumeFile(null);
      setErrors({});
    }
  }, [open, user]);

  const changeEventHandler = (e) => {
    const { name, value } = e.target;

    setInput((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const fileChangeHandler = (e) => {
    const file = e.target.files?.[0];

    if (!file) {
      setResumeFile(null);
      return;
    }

    if (file.type !== "application/pdf") {
      toast.error("Please select a PDF resume.");
      e.target.value = "";
      setResumeFile(null);
      return;
    }

    setResumeFile(file);
  };

  const validate = () => {
    const next = {};
    const email = input.email.trim();

    if (!input.fullname.trim()) next.fullname = "Enter your full name.";

    if (!email) next.email = "Enter your email address.";
    else if (!EMAIL_PATTERN.test(email))
      next.email = "Enter a valid email, like name@example.com.";

    if (!input.phoneNumber.trim())
      next.phoneNumber = "Enter your phone number.";

    return next;
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    if (loading) return;

    const nextErrors = validate();
    setErrors(nextErrors);

    const firstInvalid = [
      ["fullname", "profile-fullname"],
      ["email", "profile-email"],
      ["phoneNumber", "profile-phone"],
    ].find(([field]) => nextErrors[field]);

    if (firstInvalid) {
      document.getElementById(firstInvalid[1])?.focus();
      return;
    }

    const formData = new FormData();

    formData.append("fullname", input.fullname.trim());
    formData.append("email", input.email.trim());
    formData.append("phoneNumber", input.phoneNumber.trim());
    formData.append("bio", input.bio.trim());
    formData.append("skills", input.skills);

    if (resumeFile) {
      formData.append("file", resumeFile);
    }

    try {
      setLoading(true);

      const res = await axios.post(
        `${USER_API_END_POINT}/update/profile`,
        formData,
        {
          withCredentials: true,
        }
      );

      if (res.data.success) {
        dispatch(setUser(res.data.user));

        toast.success(
          res.data.message || "Profile updated successfully."
        );

        setOpen(false);
      }
    } catch (error) {
      console.error(
        "Update Profile Error:",
        error.response?.data || error.message
      );

      toast.error(
        error.response?.data?.message ||
          "Unable to update profile. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const currentResumeName = user?.profile?.resumeOriginalName;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-h-[90vh] w-[95vw] max-w-lg overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-heading text-xl font-semibold">
            Edit profile
          </DialogTitle>
          <p className="text-sm text-muted-foreground">
            Changes are saved to your account and shown to recruiters when you
            apply.
          </p>
        </DialogHeader>

        <form onSubmit={submitHandler} noValidate className="space-y-5">
          <TextField
            id="profile-fullname"
            name="fullname"
            label="Full name"
            autoComplete="name"
            placeholder="Your full name"
            value={input.fullname}
            onChange={changeEventHandler}
            error={errors.fullname}
          />

          <TextField
            id="profile-email"
            name="email"
            label="Email address"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={input.email}
            onChange={changeEventHandler}
            error={errors.email}
          />

          <TextField
            id="profile-phone"
            name="phoneNumber"
            label="Phone number"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="e.g. 98765 43210"
            value={input.phoneNumber}
            onChange={changeEventHandler}
            error={errors.phoneNumber}
          />

          {/* Bio */}
          <div>
            <Label htmlFor="profile-bio">Bio</Label>
            <textarea
              id="profile-bio"
              name="bio"
              value={input.bio}
              onChange={changeEventHandler}
              placeholder="A few lines about what you do and what you're looking for"
              rows={4}
              className="mt-2 w-full resize-none rounded-lg border border-input bg-transparent px-2.5 py-2 text-base outline-none transition-colors duration-150 placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40 md:text-sm"
            />
          </div>

          <TextField
            id="profile-skills"
            name="skills"
            label="Skills"
            placeholder="React.js, JavaScript, Node.js"
            hint="Separate each skill with a comma."
            value={input.skills}
            onChange={changeEventHandler}
          />

          {/* Resume */}
          <div>
            <Label htmlFor="profile-resume">Resume (PDF)</Label>

            <label className="mt-2 block cursor-pointer">
              <input
                id="profile-resume"
                type="file"
                accept=".pdf,application/pdf"
                onChange={fileChangeHandler}
                aria-describedby="profile-resume-hint"
                className="peer sr-only"
              />
              <span className="flex items-center gap-3 rounded-lg border border-dashed bg-card p-4 transition-colors duration-150 hover:border-primary peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ring">
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-muted text-muted-foreground">
                  <FileText className="size-5" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-medium">
                    {resumeFile ? resumeFile.name : "Choose a PDF"}
                  </span>
                  <span
                    id="profile-resume-hint"
                    className="mt-0.5 block text-xs text-muted-foreground"
                  >
                    {resumeFile
                      ? "This will replace your current resume when you save."
                      : currentResumeName
                        ? `Current resume: ${currentResumeName}. Leave empty to keep it.`
                        : "Leave empty to keep your current resume."}
                  </span>
                </span>
              </span>
            </label>
          </div>

          <div className="flex flex-col-reverse gap-2 pt-1 sm:flex-row sm:justify-end">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              disabled={loading}
              className="min-h-11 px-6"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={loading}
              className="min-h-11 px-6"
            >
              {loading ? (
                <>
                  <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                  Saving…
                </>
              ) : (
                "Save changes"
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default UpdateDialog;