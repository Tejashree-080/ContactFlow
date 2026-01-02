import { useEffect, useState } from "react";
import { collection, getDocs, query, orderBy, deleteDoc, doc } from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";
import ContactCard from "./ContactCard";
import "../styles/list.css";

function ContactList() {
  const [contacts, setContacts] = useState([]);

  const fetchContacts = async () => {
    const q = query(collection(db, "contacts"), orderBy("createdAt", "desc"));
    const snap = await getDocs(q);
    setContacts(snap.docs.map(d => ({ id: d.id, ...d.data() })));
  };

  const deleteContact = async (id) => {
    await deleteDoc(doc(db, "contacts", id));
    fetchContacts();
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  return (
    <div className="list">
      {contacts.length === 0 && <p>No contacts yet</p>}
      {contacts.map(c =>
        <ContactCard key={c.id} contact={c} onDelete={deleteContact} />
      )}
    </div>
  );
}

export default ContactList;
