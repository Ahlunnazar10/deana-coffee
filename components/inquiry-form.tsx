"use client";

import { useState, Fragment } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react";
import { useInquiries } from "../lib/inquiries";
import { products } from "../lib/data";
import { cn, btn } from "./ui";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  company: z.string().min(2, "Company name is required"),
  product: z.string().min(1, "Please select a product"),
  volume: z.string().min(1, "Please select a volume"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type FormData = z.infer<typeof schema>;

const volumes = ["< 100 kg", "100–500 kg", "1 MT", "5 MT", "10+ MT"];

const steps = [
  { label: "Client Details", keys: ["name", "email", "company"] },
  { label: "Requirements", keys: ["product", "volume"] },
  { label: "Message", keys: ["message"] },
];

export default function InquiryForm({
  defaultProduct,
  compact = false,
}: {
  defaultProduct?: string;
  compact?: boolean;
}) {
  const { add } = useInquiries();
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);

  const {
    register,
    handleSubmit,
    getValues,
    setError,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { product: defaultProduct ?? products[0].name },
  });

  const stepKeys = steps[step].keys;

  async function validateStep(i: number, all = false) {
    const result = await handleSubmit(
      (data) => {
        if (all || i === steps.length - 1) {
          add({
            guestName: data.name,
            guestEmail: data.email,
            companyName: data.company,
            volume: data.volume,
            message: data.message,
            productName: data.product,
          });
          setDone(true);
        } else {
          setStep(i + 1);
        }
      },
      (errs) => {
        if (!all) {
          for (const k of stepKeys) {
            const fieldErr = (errs as Record<string, unknown>)[k];
            if (fieldErr) {
              const msg = Array.isArray(fieldErr)
                ? fieldErr[0]?.message
                : (fieldErr as { message?: string })?.message;
              setError(k as never, { message: msg });
            }
          }
        }
      }
    )({
      validationMode: "all",
      criteria: stepKeys,
    } as never);
    return result;
  }

  if (done) {
    return (
      <div className="rounded-3xl border border-sage/30 bg-cream p-10 text-center">
        <CheckCircle2 className="mx-auto mb-4 h-14 w-14 text-sage" />
        <h3 className="font-display text-2xl">Inquiry Submitted</h3>
        <p className="mt-2 text-sm text-muted">
          Thank you. The Deana sales team will contact you within one business
          day.
        </p>
      </div>
    );
  }

  const inputCls = (err?: string) =>
    cn(
      "w-full rounded-xl border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-sage",
      err ? "border-red-400" : "border-cream-deep"
    );

  function renderField(k: string) {
    const err = errors[k as keyof FormData]?.message;
    switch (k) {
      case "name":
        return (
          <Field label="Full Name" error={err}>
            <input {...register("name")} className={inputCls(err)} placeholder="Your name" />
          </Field>
        );
      case "email":
        return (
          <Field label="Email" error={err}>
            <input {...register("email")} type="email" className={inputCls(err)} placeholder="name@company.com" />
          </Field>
        );
      case "company":
        return (
          <Field label="Company Name *" error={err}>
            <input {...register("company")} className={inputCls(err)} placeholder="Your company (PT / Co.)" />
          </Field>
        );
      case "product":
        return (
          <Field label="Product of Interest" error={err}>
            <select {...register("product")} className={inputCls(err)}>
              {products.map((p) => (
                <option key={p.slug}>{p.name}</option>
              ))}
            </select>
          </Field>
        );
      case "volume":
        return (
          <Field label="Estimated Volume" error={err}>
            <select {...register("volume")} className={inputCls(err)}>
              {volumes.map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
          </Field>
        );
      case "message":
        return (
          <Field label="Message / Additional Details" error={err}>
            <textarea {...register("message")} rows={4} className={inputCls(err)} placeholder="Your requirements, destination country, delivery timeline…" />
          </Field>
        );
      default:
        return null;
    }
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (step < steps.length - 1) void validateStep(step);
        else void validateStep(step, true);
      }}
      className={cn(
        "rounded-3xl border border-cream-deep bg-background p-6 sm:p-8",
        compact && "p-4 sm:p-6"
      )}
    >
      <div className="mb-8 flex items-center gap-2">
        {steps.map((s, i) => (
          <div key={`${i}-${s.label}`} className="flex flex-1 flex-col gap-2">
            <div
              className={cn(
                "h-1.5 rounded-full transition-colors",
                i <= step ? "bg-sage" : "bg-cream-deep"
              )}
            />
            <span
              className={cn(
                "text-xs font-medium",
                i <= step ? "text-sage" : "text-muted"
              )}
            >
              {i + 1}. {s.label}
            </span>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-4">
        {stepKeys.map((k) => (
          <Fragment key={k}>{renderField(k)}</Fragment>
        ))}
      </div>

      <div className="mt-8 flex items-center justify-between">
        {step > 0 ? (
          <button
            type="button"
            onClick={() => setStep((s) => s - 1)}
            className={btn.ghost}
          >
            <ChevronLeft className="h-4 w-4" /> Back
          </button>
        ) : (
          <span />
        )}
        <button type="submit" className={btn.primary}>
          {step === steps.length - 1 ? (
            "Submit Inquiry"
          ) : (
            <>
              Continue <ChevronRight className="h-4 w-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold tracking-wide text-muted uppercase">
        {label}
      </label>
      {children}
      {error ? (
        <p className="mt-1.5 text-xs font-medium text-red-500">{error}</p>
      ) : null}
    </div>
  );
}
