import "../styles/card.css";

function ContactCard({ contact, onDelete }) {
  return (
    <div className="card">
      <h3>{contact.name}</h3>
      <p>{contact.email}</p>
      <p>{contact.phone}</p>
      <p>{contact.message}</p>
      <button onClick={() => onDelete(contact.id)}>Delete</button>
    </div>
  );
}

export default ContactCard;
