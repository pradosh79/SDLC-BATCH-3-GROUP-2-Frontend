import { useState } from "react";
import { useCreateContactMutation } from "../../customHooks/queries/contact.query";

const ContactForm = () => {
  const [form, setForm] = useState({
    firstName
: "",
    lastName
: "",
    contact: "",
    email: "",
    message: "",
  });

  const [checked, setChecked] = useState(false);

  const { mutate, isPending } = useCreateContactMutation();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    mutate(form, {
      onSuccess: () => {
        // Reset form after success
        setForm({
          firstName
: "",
          lastName
: "",
          contact: "",
          email: "",
          message: "",
        });
        setChecked(false);
      },
    });
  };

  return (
    <section className="contact-section section-padding">
      <div className="container2">
        <h2 className="contact-hdr">Contact Form</h2>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group half">
            <label htmlFor="firstName">First Name*</label>
            <input
              type="text"
              name="firstName"
              id="firstName
"
              value={form.firstName
}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group half">
            <label htmlFor="lastName">Last Name*</label>
            <input
              type="text"
              name="lastName"
              id="lastName
"
              value={form.lastName
}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group half">
            <label htmlFor="contact">Contact No*</label>
            <input
              type="tel"
              name="contact"
              id="contact"
              value={form.contact}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group half">
            <label htmlFor="altContact">Alternative Contact No</label>
            <input type="tel" name="altContact" id="altContact" />
          </div>

          <div className="form-group full">
            <label htmlFor="email">Email ID*</label>
            <input
              type="email"
              name="email"
              id="email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group full">
            <label htmlFor="message">Message</label>
            <textarea
              name="message"
              id="message"
              rows="6"
              value={form.message}
              onChange={handleChange}
            />
          </div>

          <div className="form-group full checkbox-wrap">
            <input
              type="checkbox"
              checked={checked}
              id="updates"
              onChange={(e) => setChecked(e.target.checked)}
            />
            <span>Ready to receive update through E-mail or SMS</span>
          </div>

          <div className="form-group full button-wrap">
            <button type="submit" className="submit" disabled={isPending}>
              {isPending ? "Submitting..." : "Book Consultation"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default ContactForm;
