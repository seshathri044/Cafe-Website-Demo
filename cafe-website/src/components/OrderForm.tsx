import { useState, type FormEvent, type ChangeEvent } from "react";
import { CAFE } from "../config";

const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined;

interface FormState {
  name: string;
  phone: string;
  email: string;
  type: string;
  date: string;
  message: string;
}

const empty: FormState = { name: "", phone: "", email: "", type: "Takeaway Order", date: "", message: "" };
type Status = "idle" | "sending" | "success" | "error";

export default function OrderForm() {
  const [form, setForm] = useState<FormState>(empty);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const summary = () =>
    `Hi ${CAFE.name}! 👋\n*${form.type}*\nName: ${form.name}\nPhone: ${form.phone}\nDate: ${form.date || "-"}\nDetails: ${form.message}`;

  const valid = () => {
    if (!form.name.trim() || !form.phone.trim() || !form.message.trim()) {
      setError("Please fill your name, phone number and order / requirement details.");
      setStatus("error");
      return false;
    }
    return true;
  };

  // 1) Email delivery to the owner via Web3Forms (no backend needed)
  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!valid()) return;
    if (!WEB3FORMS_KEY) {
      setError("Email is not configured yet. Please use 'Send on WhatsApp' or call us.");
      setStatus("error");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `New ${form.type} from ${form.name} – ${CAFE.name}`,
          from_name: CAFE.name + " Website",
          ...form,
        }),
      });
      const data = (await res.json()) as { success: boolean; message?: string };
      if (data.success) {
        setStatus("success");
        setForm(empty);
      } else {
        throw new Error(data.message || "Failed");
      }
    } catch {
      setError("Sorry, something went wrong. Please try WhatsApp or call us.");
      setStatus("error");
    }
  };

  // 2) Instant delivery to the owner's WhatsApp
  const sendWhatsApp = () => {
    if (!valid()) return;
    window.open(`https://wa.me/${CAFE.whatsapp}?text=${encodeURIComponent(summary())}`, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="order" className="section order">
      <div className="container order-grid">
        <div className="order-info">
          <span className="eyebrow light">Order / Requirement</span>
          <h2>Tell us what you need</h2>
          <p>
            Want to place an order, book a table, plan a birthday party or order in bulk?
            Fill the form and our team will contact you shortly.
          </p>
          <ul className="ticks light">
            <li>Takeaway & pre-orders</li>
            <li>Table reservations</li>
            <li>Birthday / party / corporate events</li>
            <li>Bulk & catering orders</li>
          </ul>
          <p className="small">📞 Prefer to talk? Call <a href={`tel:${CAFE.phone.replace(/\s/g, "")}`}>{CAFE.phone}</a></p>
        </div>

        <form className="form card" onSubmit={onSubmit} noValidate>
          <div className="form-row">
            <label>Your Name *
              <input name="name" value={form.name} onChange={onChange} placeholder="Enter your name" autoComplete="name" />
            </label>
            <label>Phone Number *
              <input name="phone" type="tel" value={form.phone} onChange={onChange} placeholder="+91 98765 43210" autoComplete="tel" />
            </label>
          </div>
          <div className="form-row">
            <label>Email (optional)
              <input name="email" type="email" value={form.email} onChange={onChange} placeholder="you@example.com" autoComplete="email" />
            </label>
            <label>I want to
              <select name="type" value={form.type} onChange={onChange}>
                <option>Takeaway Order</option>
                <option>Table Reservation</option>
                <option>Birthday / Party Booking</option>
                <option>Bulk / Catering Order</option>
                <option>Other Requirement</option>
              </select>
            </label>
          </div>
          <label>Date needed (optional)
            <input name="date" type="date" value={form.date} onChange={onChange} />
          </label>
          <label>Order / Requirement details *
            <textarea name="message" rows={4} value={form.message} onChange={onChange} placeholder="Example: 2 cappuccino, 1 pasta for 7 PM pickup" />
          </label>

          {status === "error" && <p className="msg err">{error}</p>}
          {status === "success" && <p className="msg ok">✅ Thank you! We received your request and will contact you soon.</p>}

          <div className="form-actions">
            <button type="submit" className="btn btn-primary" disabled={status === "sending"}>
              {status === "sending" ? "Sending..." : "Send Request"}
            </button>
            <button type="button" className="btn btn-whatsapp" onClick={sendWhatsApp}>
              💬 Send on WhatsApp
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
