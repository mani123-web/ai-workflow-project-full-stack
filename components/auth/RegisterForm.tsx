"use client";

import axios from "axios";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { signIn } from "next-auth/react";

import {
  registerSchema,
  RegisterInput,
} from "@/schemas/auth.schema";

type FieldErrors = Partial<
  Record<keyof RegisterInput, string>
>;

export default function RegisterForm() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const [fieldErrors, setFieldErrors] =
    useState<FieldErrors>({});

  const [data, setData] =
    useState<RegisterInput>({
      name: "",
      email: "",
      password: "",
    });

  const handleChange = (
    field: keyof RegisterInput,
    value: string
  ) => {
    setData((prev) => ({
      ...prev,
      [field]: value,
    }));

    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({
        ...prev,
        [field]: undefined,
      }));
    }
  };

  const handleSubmit = async () => {
    const result =
      registerSchema.safeParse(data);

    if (!result.success) {
      const errors: FieldErrors = {};

      result.error.issues.forEach((issue) => {
        const field =
          issue.path[0] as keyof RegisterInput;

        if (!errors[field]) {
          errors[field] = issue.message;
        }
      });

      setFieldErrors(errors);

      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(
        "/api/auth/register",
        data
      );

      if (res.data.success) {
        router.push("/login");
      }
    } catch (error: any) {
      alert(
        error?.response?.data?.message ||
          "Registration Failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-sky-50 p-4">
      <div className="w-full max-w-sm sm:max-w-md bg-white p-6 sm:p-8 rounded-2xl shadow-lg border">

        <h2 className="text-xl sm:text-2xl font-bold text-center mb-4 sm:mb-6">
          Create Account
        </h2>

        <button
          disabled={loading}
          onClick={() =>
            signIn("google", {
              callbackUrl: "/dashboard",
            })
          }
          className="w-full mb-3 py-2.5 sm:py-3 text-sm border rounded-lg hover:bg-gray-200 transition-colors"
        >
          Continue with Google
        </button>

        <button
          disabled={loading}
          onClick={() =>
            signIn("github", {
              callbackUrl: "/dashboard",
            })
          }
          className="w-full mb-4 py-2.5 sm:py-3 text-sm border rounded-lg hover:bg-gray-200 transition-colors"
        >
          Continue with GitHub
        </button>

        <div className="flex items-center gap-2 mb-4">
          <hr className="flex-1" />
          <span className="text-sm text-gray-500">
            OR
          </span>
          <hr className="flex-1" />
        </div>

        <input
          value={data.name}
          onChange={(e) =>
            handleChange(
              "name",
              e.target.value
            )
          }
          placeholder="Full Name"
          className="w-full mb-2 p-2.5 sm:p-3 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {fieldErrors.name && (
          <p className="text-red-500 text-xs sm:text-sm mb-2">
            {fieldErrors.name}
          </p>
        )}

        <input
          value={data.email}
          onChange={(e) =>
            handleChange(
              "email",
              e.target.value
            )
          }
          placeholder="Email"
          className="w-full mb-2 p-2.5 sm:p-3 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {fieldErrors.email && (
          <p className="text-red-500 text-xs sm:text-sm mb-2">
            {fieldErrors.email}
          </p>
        )}

        <input
          type="password"
          value={data.password}
          onChange={(e) =>
            handleChange(
              "password",
              e.target.value
            )
          }
          placeholder="Password"
          className="w-full mb-2 p-2.5 sm:p-3 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {fieldErrors.password && (
          <p className="text-red-500 text-xs sm:text-sm mb-2">
            {fieldErrors.password}
          </p>
        )}

        <button
          disabled={loading}
          onClick={handleSubmit}
          className="w-full bg-black text-white py-2.5 sm:py-3 text-sm rounded-lg hover:bg-gray-800 transition-colors disabled:opacity-50"
        >
          {loading
            ? "Creating..."
            : "Create Account"}
        </button>

        <p className="text-center mt-4 text-xs sm:text-sm text-gray-600">
          Already have an account?{" "}
          <span
            onClick={() =>
              router.push("/login")
            }
            className="cursor-pointer font-medium text-blue-600 hover:text-blue-700"
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}