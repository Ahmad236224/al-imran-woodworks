"use client";

import { createContext, useCallback, useContext, useEffect, useId, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Minus, Plus, X } from "lucide-react";
import { buildEnquiryMessage, buildWhatsAppUrl, configuredWhatsAppNumber, productLabel, type EnquiryDetails } from "@/lib/whatsapp";
import { business } from "@/config/site";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { cn } from "@/lib/cn";

export interface EnquiryRequest extends Omit<EnquiryDetails, "url" | "finish" | "dimensions" | "quantity" | "city" | "notes"> {
  /** Site path of the page the enquiry is about; converted to an absolute URL in the message. */
  path?: string;
  finishOptions?: string[];
  sizeOptions?: string[];
  askQuantity?: boolean;
}

interface Ctx {
  open: (req: EnquiryRequest) => void;
}

const EnquiryContext = createContext<Ctx | null>(null);

export function useEnquiry(): Ctx {
  const ctx = useContext(EnquiryContext);
  if (!ctx) throw new Error("useEnquiry must be used inside <EnquiryProvider>");
  return ctx;
}

export function EnquiryProvider({ children }: { children: React.ReactNode }) {
  const [req, setReq] = useState<EnquiryRequest | null>(null);
  const [session, setSession] = useState(0);
  const open = useCallback((r: EnquiryRequest) => {
    setReq(r);
    setSession((s) => s + 1);
  }, []);
  const value = useMemo(() => ({ open }), [open]);
  return (
    <EnquiryContext.Provider value={value}>
      {children}
      <EnquirySheet key={session} request={req} onClosed={() => setReq(null)} />
    </EnquiryContext.Provider>
  );
}

function Chips({ options, value, onChange, name }: { options: string[]; value: string; onChange: (v: string) => void; name: string }) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label={name}>
      {options.map((o) => (
        <button key={o} type="button" className="chip" aria-pressed={value === o} onClick={() => onChange(value === o ? "" : o)}>
          {o}
        </button>
      ))}
    </div>
  );
}

function EnquirySheet({ request, onClosed }: { request: EnquiryRequest | null; onClosed: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const uid = useId();
  const [finish, setFinish] = useState("");
  const [finishOther, setFinishOther] = useState("");
  const [size, setSize] = useState("");
  const [sizeDetail, setSizeDetail] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [city, setCity] = useState("");
  const [notes, setNotes] = useState("");
  const [copied, setCopied] = useState(false);
  const [origin, setOrigin] = useState("");

  const number = configuredWhatsAppNumber();

  useEffect(() => {
    const d = ref.current;
    if (!request || !d) return;
    // origin is only known in the browser; read once when the sheet opens
    setOrigin(window.location.origin);
    if (!d.open) d.showModal();
    document.documentElement.style.overflow = "hidden";
    const onClose = () => {
      document.documentElement.style.overflow = "";
      onClosed();
    };
    d.addEventListener("close", onClose);
    return () => {
      d.removeEventListener("close", onClose);
      document.documentElement.style.overflow = "";
    };
  }, [request, onClosed]);

  const details: EnquiryDetails | null = request
    ? {
        context: request.context,
        productName: request.productName,
        modelNumber: request.modelNumber,
        categoryName: request.categoryName,
        attributes: request.attributes,
        projectTitle: request.projectTitle,
        finish: finishOther.trim() || finish,
        dimensions: [size, sizeDetail.trim()].filter(Boolean).join(" — "),
        quantity: request.askQuantity ? quantity : undefined,
        city,
        notes,
        url: request.path && origin ? new URL(request.path, origin).toString() : undefined,
      }
    : null;
  const message = details ? buildEnquiryMessage(details) : "";
  const href = number && message ? buildWhatsAppUrl(number, message) : undefined;

  const title = request
    ? request.context === "product"
      ? productLabel(request.productName, request.modelNumber)
      : request.context === "category"
        ? request.categoryName
        : request.context === "project"
          ? request.projectTitle || "A project like this"
          : request.context === "bespoke"
            ? "A bespoke commission"
            : "Your project"
    : "";

  const close = () => ref.current?.close();

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <dialog
      ref={ref}
      aria-labelledby={`${uid}-title`}
      className="enquiry-sheet m-0 ml-auto h-[100dvh] max-h-none w-full max-w-none bg-transparent p-0 backdrop:bg-ebony/60 backdrop:backdrop-blur-[2px] md:w-[min(34rem,100%)]"
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      {request && (
        <div className="flex h-full flex-col bg-ivory text-charcoal md:border-l md:border-linen">
          <div className="flex items-start justify-between gap-6 border-b border-linen px-6 pb-6 pt-7 md:px-10">
            <div>
              <p className="eyebrow text-walnut">Enquire on WhatsApp</p>
              <h2 id={`${uid}-title`} className="display-s mt-3">
                {title}
              </h2>
              {request.context === "product" && request.modelNumber && (
                <p className="meta mt-2 text-stone-ink">
                  Model <span className="numeral text-charcoal">{request.modelNumber}</span>
                </p>
              )}
            </div>
            <button type="button" onClick={close} className="-mr-2 grid size-11 shrink-0 place-items-center" aria-label="Close enquiry">
              <X className="size-5" strokeWidth={1.25} />
            </button>
          </div>

          <form
            className="flex-1 space-y-8 overflow-y-auto px-6 py-8 md:px-10"
            onSubmit={(e) => {
              e.preventDefault();
              if (href) window.open(href, "_blank", "noopener,noreferrer");
            }}
          >
            <p className="text-[0.9375rem] leading-relaxed text-stone-ink">
              Everything below is optional. Add what you know and we will prepare a WhatsApp message for you to review before sending.
            </p>

            {request.finishOptions && request.finishOptions.length > 0 && (
              <fieldset>
                <legend className="field-label">Preferred finish</legend>
                <Chips name="Preferred finish" options={request.finishOptions} value={finish} onChange={setFinish} />
                <label htmlFor={`${uid}-finish`} className="sr-only">
                  Or describe the finish
                </label>
                <input id={`${uid}-finish`} className="field mt-3" placeholder="Or describe it — e.g. matte walnut" value={finishOther} onChange={(e) => setFinishOther(e.target.value)} />
              </fieldset>
            )}

            {request.sizeOptions && request.sizeOptions.length > 0 && (
              <fieldset>
                <legend className="field-label">Dimensions</legend>
                <Chips name="Dimensions" options={request.sizeOptions} value={size} onChange={setSize} />
                <label htmlFor={`${uid}-size`} className="sr-only">
                  Measurements
                </label>
                <input id={`${uid}-size`} className="field mt-3" placeholder="Measurements, if known — e.g. 7 ft × 4 ft" value={sizeDetail} onChange={(e) => setSizeDetail(e.target.value)} />
              </fieldset>
            )}

            {request.askQuantity && (
              <div>
                <label htmlFor={`${uid}-qty`} className="field-label">
                  Quantity
                </label>
                <div className="flex items-center gap-3">
                  <button type="button" className="grid size-11 place-items-center border border-linen" aria-label="Decrease quantity" onClick={() => setQuantity((q) => Math.max(1, q - 1))}>
                    <Minus className="size-4" strokeWidth={1.25} />
                  </button>
                  <input
                    id={`${uid}-qty`}
                    type="number"
                    inputMode="numeric"
                    min={1}
                    max={999}
                    className="field numeral w-20 text-center text-lg"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.min(999, Math.max(1, Number(e.target.value) || 1)))}
                  />
                  <button type="button" className="grid size-11 place-items-center border border-linen" aria-label="Increase quantity" onClick={() => setQuantity((q) => Math.min(999, q + 1))}>
                    <Plus className="size-4" strokeWidth={1.25} />
                  </button>
                </div>
              </div>
            )}

            <div>
              <label htmlFor={`${uid}-city`} className="field-label">
                Project city
              </label>
              <input id={`${uid}-city`} className="field" autoComplete="address-level2" value={city} onChange={(e) => setCity(e.target.value)} />
            </div>

            <div>
              <label htmlFor={`${uid}-notes`} className="field-label">
                Anything else
              </label>
              <textarea id={`${uid}-notes`} className="field" placeholder="Timeline, references, site details…" value={notes} onChange={(e) => setNotes(e.target.value)} />
            </div>

            <details className="group border-t border-linen pt-5">
              <summary className="eyebrow flex cursor-pointer list-none items-center justify-between text-stone-ink">
                Preview message
                <Plus className="size-4 transition-transform group-open:rotate-45" strokeWidth={1.25} aria-hidden="true" />
              </summary>
              <pre data-testid="enquiry-preview" className="mt-4 whitespace-pre-wrap bg-parchment/60 p-4 font-sans text-[0.875rem] leading-relaxed text-charcoal">
                {message}
              </pre>
            </details>

            <div className="sticky bottom-0 -mx-6 border-t border-linen bg-ivory px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-5 md:-mx-10 md:px-10">
              {href ? (
                <>
                  <a href={href} target="_blank" rel="noopener noreferrer" className="btn btn-solid w-full" data-testid="whatsapp-link">
                    <WhatsAppIcon className="size-[1.1rem] shrink-0 text-[#25D366]" />
                    Continue to WhatsApp
                    <ArrowUpRight className="size-4" strokeWidth={1.25} aria-hidden="true" />
                  </a>
                  <p className="meta mt-3 text-center text-stone-ink">Opens WhatsApp with your message ready to review. Nothing is sent automatically.</p>
                </>
              ) : (
                <div data-testid="whatsapp-pending">
                  <button type="button" aria-disabled="true" className="btn btn-solid w-full" onClick={(e) => e.preventDefault()}>
                    WhatsApp line being configured
                  </button>
                  <p className="meta mt-3 text-stone-ink">
                    Our WhatsApp enquiry line is being set up. Copy your message and send it to us on {business.social.instagram.label} or {business.social.facebook.label} in the meantime.
                  </p>
                  <div className="mt-4 grid grid-cols-1 gap-2 xs:grid-cols-3">
                    <button type="button" onClick={copy} className="btn btn-outline !px-3">
                      {copied ? <Check className="size-4" strokeWidth={1.25} aria-hidden="true" /> : <Copy className="size-4" strokeWidth={1.25} aria-hidden="true" />}
                      <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
                    </button>
                    <a href={business.social.instagram.url} target="_blank" rel="noopener noreferrer" className={cn("btn btn-outline !px-3")}>
                      Instagram
                    </a>
                    <a href={business.social.facebook.url} target="_blank" rel="noopener noreferrer" className="btn btn-outline !px-3">
                      Facebook
                    </a>
                  </div>
                </div>
              )}
            </div>
          </form>
        </div>
      )}
    </dialog>
  );
}
