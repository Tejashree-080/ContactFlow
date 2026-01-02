import { useState } from "react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";
import InputField from "./InputField";
import "../styles/form.css";

function ContactForm() {
  const [data, setData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const validate = () => {
    let err = {};
    if (!data.name) err.name = "Name required";
    if (!/\S+@\S+\.\S+/.test(data.email)) err.email = "Invalid email";
    if (!data.phone) err.phone = "Phone required";
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    await addDoc(collection(db, "contacts"), {
      name:data.name,
      email:data.email,
      phone:data.phone,
      message: data.message,
      createdAt: serverTimestamp()
    });

    setSuccess("Contact added successfully!");
    setData({ name: "", email: "", phone: "", message: "" });
    setTimeout(() => setSuccess(""), 2000);
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>Add Contact</h2>

      <InputField label="Name" type="text"
        value={data.name}
        onChange={(e) => setData({ ...data, name: e.target.value })}
        error={errors.name}
      />

      <InputField label="Email" type="email"
        value={data.email}
        onChange={(e) => setData({ ...data, email: e.target.value })}
        error={errors.email}
      />

      <InputField label="Phone" type="text"
        value={data.phone}
        onChange={(e) => setData({ ...data, phone: e.target.value })}
        error={errors.phone}
      />

      <textarea
        placeholder="Message (optional)"
        value={data.message}
        onChange={(e) => setData({ ...data, message: e.target.value })}
      />

      <button type="submit">Save Contact</button>
      {success && <p className="success">{success}</p>}
    </form>
  );
}

export default ContactForm;
