"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { AuthService } from "../../services/auth.service";

import AppCard from "../../components/ui/app-card";
import AppCardContent from "../../components/ui/app-card-content";
import AppButton from "../../components/ui/app-button";
import AppInput from "../../components/ui/app-input";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  async function handleLogin() {
    if (!email.trim()) {
      toast.error(
        "Please enter your email."
      );
      return;
    }

    if (!password.trim()) {
      toast.error(
        "Please enter your password."
      );
      return;
    }

    setLoading(true);

const { error } =
  await AuthService.signIn(
    email,
    password
  );

    setLoading(false);

    if (error) {
      toast.error(error.message);
      return;
    }

    toast.success(
      "Welcome back!"
    );

    router.push("/dashboard");
  }

  return (
    <main
      className="
        min-h-screen
        flex
        items-center
        justify-center
        bg-slate-100
        p-6
      "
    >
      <div className="w-full max-w-md">

        <div className="text-center mb-8">

          <h1 className="text-4xl font-bold">
            CRM
          </h1>

          <p className="text-slate-500 mt-2">
            Welcome back
          </p>

        </div>

        <AppCard>

          <AppCardContent>

            <div className="space-y-5">

              <AppInput
                label="Email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) =>
                  setEmail(
                    e.target.value
                  )
                }
                onKeyDown={(e) => {
                  if (
                    e.key === "Enter"
                  ) {
                    handleLogin();
                  }
                }}
              />

              <AppInput
                label="Password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) =>
                  setPassword(
                    e.target.value
                  )
                }
                onKeyDown={(e) => {
                  if (
                    e.key === "Enter"
                  ) {
                    handleLogin();
                  }
                }}
              />

              <AppButton
                fullWidth
                onClick={handleLogin}
                disabled={loading}
              >
                {loading
                  ? "Signing In..."
                  : "Sign In"}
              </AppButton>

            </div>

          </AppCardContent>

        </AppCard>

        <p className="mt-6 text-center text-sm text-slate-400">
          CRM v1.0
        </p>

      </div>
    </main>
  );
}