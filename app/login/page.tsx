"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { Button, Card, Input } from "@/components/ui";
import { useAuth } from "@/lib/auth-context";
import { useAppPreferences } from "@/components/theme-provider";

export default function LoginPage() {
  const router = useRouter();
<<<<<<< HEAD
  const { signIn } = useAuth();
  const { language } = useAppPreferences();
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email") ?? "");
    const password = String(form.get("password") ?? "");
    const res = signIn(email, password);
    if (!res.ok) {
      setError(language === "ar" ? "بيانات الدخول غير صحيحة (تجريبية)." : res.error ?? "Invalid credentials.");
      return;
    }
    router.push("/");
=======
  const { signIn, isLoading } = useAuth();
  const { language } = useAppPreferences();
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email") ?? "");
    const password = String(form.get("password") ?? "");
    const res = await signIn(email, password);
    setSubmitting(false);
    if (!res.ok) {
      setError(language === "ar" ? "بيانات الدخول غير صحيحة." : res.error ?? "Invalid credentials.");
      return;
    }
    router.push("/");
    router.refresh();
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
  };

  return (
    <div className="mx-auto max-w-md space-y-5">
      <h1 className="section-title text-3xl font-bold">{language === "ar" ? "تسجيل الدخول" : "Login"}</h1>
      <Card>
        <form className="space-y-3" onSubmit={handleSubmit}>
          <Input name="email" placeholder={language === "ar" ? "البريد الإلكتروني" : "Email address"} type="email" autoComplete="email" required />
          <Input name="password" placeholder={language === "ar" ? "كلمة المرور" : "Password"} type="password" autoComplete="current-password" required />
<<<<<<< HEAD
          <Button type="submit" className="w-full">
            {language === "ar" ? "دخول" : "Sign in"}
          </Button>
          {error ? <p className="text-sm text-accent">{error}</p> : null}
          <p className="text-xs text-text-muted">
            {language === "ar"
              ? "حساب تجريبي: user@novacart.ai / User1234 — أدمن: admin@novacart.ai / Admin1234"
              : "Demo: user@novacart.ai / User1234 — Admin: admin@novacart.ai / Admin1234"}
          </p>
=======
          <Button type="submit" className="w-full" disabled={submitting || isLoading}>
            {submitting ? "Signing in…" : language === "ar" ? "دخول" : "Sign in"}
          </Button>
          {error ? <p className="text-sm text-accent">{error}</p> : null}
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
        </form>
        <p className="mt-4 text-sm text-text-muted">
          {language === "ar" ? "مستخدم جديد؟" : "New here?"}{" "}
          <Link href="/register" className="font-semibold text-primary">
            {language === "ar" ? "إنشاء حساب" : "Create account"}
          </Link>
        </p>
      </Card>
    </div>
  );
}
