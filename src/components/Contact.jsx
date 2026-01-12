import { useState } from "react";

function Contact() {
  const [message, setMessage] = useState("");

  const handleSend = () => {
    const subject = "Portfolio Contact";
    const body = encodeURIComponent(message);
    window.location.href =
      `mailto:latchayav@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section className="section section-alt">
      <h3 className="section-title">Contact</h3>

      <p>Email: <strong>latchayav@gmail.com</strong></p>

      <div className="contact-box">
        <textarea
          placeholder="Write your message here..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <button onClick={handleSend}>Send Message</button>
      </div>
    </section>
  );
}

export default Contact;
