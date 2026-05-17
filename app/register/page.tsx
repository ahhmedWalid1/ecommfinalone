"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
<<<<<<< HEAD
import { FormEvent } from "react";
=======
import { FormEvent, useState } from "react";
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
import { Button, Card, Input } from "@/components/ui";
import { useAuth } from "@/lib/auth-context";
import { useAppPreferences } from "@/components/theme-provider";

export default function RegisterPage() {
  const router = useRouter();
<<<<<<< HEAD
  const { signIn } = useAuth();
  const { language } = useAppPreferences();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Demo register: just signs in as customer.
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email") ?? "user@novacart.ai");
    const password = String(form.get("password") ?? "User1234");
    signIn(email, password);
    router.push("/");
=======
  const { register, checkEmailExists } = useAuth();
  const { language } = useAppPreferences();
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email") ?? "").trim();
    const displayName = String(form.get("name") ?? "").trim();
    const password = String(form.get("password") ?? "");
    const phoneNumber = String(form.get("phone") ?? "").trim() || "0000000000";

    try {
      const exists = await checkEmailExists(email);
      if (exists) {
        setError(language === "ar" ? "البريد مستخدم بالفعل." : "Email is already registered.");
        setSubmitting(false);
        return;
      }
    } catch {
      /* continue if check fails */
    }

    const res = await register({
      email,
      displayName,
      userName: email,
      password,
      phoneNumber,
    });
    setSubmitting(false);
    if (!res.ok) {
      setError(res.error ?? "Registration failed.");
      return;
    }
    router.push("/");
    router.refresh();
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
  };

  return (
    <div className="mx-auto max-w-md space-y-5">
      <h1 className="section-title text-3xl font-bold">{language === "ar" ? "إنشاء حساب" : "Register"}</h1>
      <Card>
        <form className="space-y-3" onSubmit={handleSubmit}>
          <Input name="name" placeholder={language === "ar" ? "الاسم الكامل" : "Full name"} autoComplete="name" required />
          <Input name="email" placeholder={language === "ar" ? "البريد الإلكتروني" : "Email address"} type="email" autoComplete="email" required />
<<<<<<< HEAD
          <Input name="password" placeholder={language === "ar" ? "كلمة المرور" : "Password"} type="password" autoComplete="new-password" required minLength={6} />
          <Button type="submit" className="w-full">
            {language === "ar" ? "إنشاء حساب" : "Create account"}
          </Button>
=======
          <Input name="phone" placeholder={language === "ar" ? "رقم الهاتف" : "Phone number"} type="tel" autoComplete="tel" />
          <Input name="password" placeholder={language === "ar" ? "كلمة المرور" : "Password"} type="password" autoComplete="new-password" required minLength={6} />
          <Button type="submit" className="w-full" disabled={submitting}>
            {submitting ? "Creating account…" : language === "ar" ? "إنشاء حساب" : "Create account"}
          </Button>
          {error ? <p className="text-sm text-accent">{error}</p> : null}
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
        </form>
        <p className="mt-4 text-sm text-text-muted">
          {language === "ar" ? "لديك حساب بالفعل؟" : "Already have an account?"}{" "}
          <Link href="/login" className="font-semibold text-primary">
            {language === "ar" ? "تسجيل الدخول" : "Login"}
          </Link>
        </p>
      </Card>
    </div>
  );
}
