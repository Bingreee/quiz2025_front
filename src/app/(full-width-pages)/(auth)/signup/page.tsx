import SignUpForm from "@/components/auth/SignUpForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "QUIZ2025 회원가입",
  description: "QUIZ2025 회원가입",
  // other metadata
};

export default function SignUp() {
  return <SignUpForm />;
}
