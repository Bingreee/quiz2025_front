import SignInForm from "@/components/auth/SignInForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "QUIZ2025 Login",
  description: "QUIZ2025 Login",
};

export default function SignIn() {
  return <SignInForm />;
}
