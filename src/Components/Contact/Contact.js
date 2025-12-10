import React, { useState } from "react";
import Email from "./Email.png";
import Phone from "./Phone.png";
import Location from "./Location.png";
import "./Contact.css";
import Swal from 'sweetalert2'

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState("");
  const [formData, setFormData] = useState({}); // ✅ Added missing state

  const onSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true); // ✅ Start loading

    const formData = new FormData(event.target);
    formData.append("access_key", "79211b00-2da2-4677-9e2b-0bd47ebf8974");

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: json
    }).then((res) => res.json());

    setIsSubmitting(false); // ✅ Stop loading

    if (res.success) {
      Swal.fire({
      title: "Success!",
      text: "Message sent successfully!",
      icon: "success"
});
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section className="contact-root">
      <h1 className="contact-title">
        Get in <span className="contact-title-accent">touch</span>
      </h1>

      <div className="contact-container">
        <div className="contact-left">
          <h2 className="contact-subtitle">Let's talk</h2>
          <p className="contact-desc">
            I'm currently available to take on new projects, so feel free to
            send me a message about anything that you want me to work on. You
            can contact me anytime.
          </p>

          <div className="contact-info">
            <div className="info-item">
              <img src={Email} alt="email" className="info-icon" />
              <span className="info-text">naresh05dev@gmail.com</span>
            </div>

            <div className="info-item">
              <img src={Phone} alt="phone" className="info-icon" />
              <span className="info-text">+91 9360898990</span>
            </div>

            <div className="info-item">
              <img src={Location} alt="location" className="info-icon" />
              <span className="info-text">Tiruvannamalai, India</span>
            </div>
          </div>
        </div>

        <div className="contact-right">
          <form className="contact-form" onSubmit={onSubmit}>
            <label className="form-label">Your Name</label>
            <input
              className="form-input"
              type="text"
              name="name"
              placeholder="Naresh kumar A"
              onChange={handleChange}
              required
            />

            <label className="form-label">Your Email</label>
            <input
              className="form-input"
              type="email"
              name="email"
              placeholder="example@gmail.com"
              onChange={handleChange}
              required
            />

            <label className="form-label">Write your message here</label>
            <textarea
              className="form-textarea"
              placeholder="Write your message here"
              name="message"
              onChange={handleChange}
              required
            />

            <button
              className="form-button"
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Sending..." : "Send Message"}
            </button>

            {result && <p className="form-result">{result}</p>}
          </form>
        </div>
      </div>
    </section>
  );
}



// import React, { useState } from "react";
// import Email from "./Email.png";
// import Phone from "./Phone.png";
// import Location from "./Location.png";
// import "./Contact.css";

// export default function Contact() {
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [result, setResult] = useState("");

//   const onSubmit = async (event) => {
//     event.preventDefault();
//     setIsSubmitting(true);
//     setResult("");

//     const formData = new FormData(event.target);
//     // ✅ Replace this with your real Web3Forms access key
//     formData.append("access_key", "79211b00-2da2-4677-9e2b-0bd47ebf8974");

//     const res = await fetch("https://api.web3forms.com/submit", {
//       method: "POST",
//       body: formData
//     }).then((res) => res.json());

//     setIsSubmitting(false);

//     if (res.success) {
//       setResult("✅ Message sent successfully!");
//       event.target.reset();
//     } else {
//       setResult("❌ Message failed. Please try again.");
//       console.error("Web3Forms error:", res);
//     }
//   };

//   return (
//     <section className="contact-root">
//       <h1 className="contact-title">
//         Get in <span className="contact-title-accent">touch</span>
//       </h1>

//       <div className="contact-container">
//         {/* LEFT SIDE */}
//         <div className="contact-left">
//           <h2 className="contact-subtitle">Let's talk</h2>
//           <p className="contact-desc">
//             I'm currently available to take on new projects, so feel free to send me a message about anything
//             you want me to work on. You can contact me anytime.
//           </p>

//           <div className="contact-info">
//             <div className="info-item">
//               <img src={Email} alt="email" className="info-icon" />
//               <span className="info-text">naresh05dev@gmail.com</span>
//             </div>

//             <div className="info-item">
//               <img src={Phone} alt="phone" className="info-icon" />
//               <span className="info-text">+91 9360898990</span>
//             </div>

//             <div className="info-item">
//               <img src={Location} alt="location" className="info-icon" />
//               <span className="info-text">Tiruvannamalai, India</span>
//             </div>
//           </div>
//         </div>

//         {/* RIGHT SIDE */}
//         <div className="contact-right">
//           <form className="contact-form" onSubmit={onSubmit}>
//             <label className="form-label">Your Name</label>
//             <input
//               className="form-input"
//               type="text"
//               name="name"
//               placeholder="Naresh Kumar A"
//               required
//             />

//             <label className="form-label">Your Email</label>
//             <input
//               className="form-input"
//               type="email"
//               name="email"
//               placeholder="example@gmail.com"
//               required
//             />

//             <label className="form-label">Write your message here</label>
//             <textarea
//               className="form-textarea"
//               name="message"
//               placeholder="Write your message here"
//               required
//             ></textarea>

//             <button className="form-button" type="submit" disabled={isSubmitting}>
//               {isSubmitting ? "Sending..." : "Submit Now"}
//             </button>

//             {result && (
//               <p style={{ marginTop: "10px", color: "#ccc", fontSize: "14px" }}>
//                 {result}
//               </p>
//             )}
//           </form>
//         </div>
//       </div>
//     </section>
//   );
// }
