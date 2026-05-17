"use client";

import { useMemo, useState } from "react";
import { Button, Card, Input } from "@/components/ui";
import { useAppPreferences } from "@/components/theme-provider";

type Message = { role: "user" | "assistant"; text: string };

export default function HelpPage() {
  const { language } = useAppPreferences();
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      text:
        language === "ar"
          ? "أهلاً! كيف أقدر أساعدك؟ جرّب: تتبع طلبي أو طريقة تطبيق كود الخصم."
          : "Hi! How can I help? Try: track my order or how to apply a coupon.",
    },
  ]);

  const title = language === "ar" ? "مركز المساعدة" : "Help Center";
  const placeholder = language === "ar" ? "اكتب سؤالك…" : "Type your question…";
  const sendLabel = language === "ar" ? "إرسال" : "Send";

  const suggestions = useMemo(
    () =>
      language === "ar"
        ? ["تتبع الطلب", "إرجاع المنتج", "تطبيق كود خصم"]
        : ["Order tracking", "Returns", "Apply coupon"],
    [language],
  );

  const send = () => {
    const q = input.trim();
    if (!q) return;
    setMessages((prev) => [...prev, { role: "user", text: q }]);
    setInput("");
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text:
            language === "ar"
              ? "تمام. لو حاب تتبع طلبك: ادخل الحساب ← سجل الطلبات ← اختر الطلب لرؤية حالة الشحن."
              : "Sure. To track your order: go to Account → Order History → open an order to see shipping status.",
        },
      ]);
    }, 250);
  };

  return (
    <div className="space-y-6">
      <section className="animate-float sheen-hover glass rounded-3xl p-6 md:p-8">
        <h1 className="section-title text-3xl font-bold">{title}</h1>
        <p className="mt-2 text-sm text-text-muted">
          {language === "ar"
            ? "دردشة دعم سريعة مع اقتراحات جاهزة."
            : "Fast support chat with quick suggestions."}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {suggestions.map((s) => (
            <button
              key={s}
              type="button"
              className="rounded-full bg-surface-2 px-3 py-1 text-sm transition hover:bg-primary/10"
              onClick={() => setInput(s)}
            >
              {s}
            </button>
          ))}
        </div>
      </section>

      <Card>
        <div className="space-y-3">
          <div className="max-h-[340px] space-y-2 overflow-y-auto rounded-2xl bg-surface-2 p-4">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`w-fit max-w-[90%] rounded-2xl px-3 py-2 text-sm ${
                  m.role === "user" ? "ml-auto bg-primary text-white" : "bg-surface text-text"
                }`}
              >
                {m.text}
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={placeholder}
              onKeyDown={(e) => {
                if (e.key === "Enter") send();
              }}
            />
            <Button type="button" onClick={send}>
              {sendLabel}
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}

