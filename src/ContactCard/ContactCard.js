import './ContactCard.css';

function ContactCard({contactName, 
  contactPhone,
  contactCity,
  contactCategory,
  contactPhoto,
  contactMailId,
  contactId,
  deleteContact,
  setVisibility,
  onEditClick,
  onViewClick }) {

  return (
    <div class="contact-card">
        <div class="contact-content">
            <img src={contactPhoto} alt="Profile" class="contact-photo"/>
            <div class="contact-info">
                <p><strong>Name:</strong> {contactName}</p>
                <p><strong>City:</strong> {contactCity}</p>
                <p><strong>Mail Id:</strong> {contactMailId}</p>
                <p><strong>Phone:</strong> {contactPhone}</p>
                <p><strong>Category:</strong> {contactCategory}</p>
            </div>
        </div>
        <div class="button-container">
            <button class="view-btn" onClick={() => {
              setVisibility(true);
              onViewClick(contactId)
            }}>View</button>
            <button class="edit-btn" onClick={() => {
              setVisibility(true);
              onEditClick(contactId);
            }}>Edit</button>
            <button onClick={() => deleteContact(contactId)} class="delete-btn">Delete</button>
        </div>
    </div>
  );
}

export default ContactCard;
