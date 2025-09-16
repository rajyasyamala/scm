import './Home.css';
import ContactCard from '../ContactCard/ContactCard';
import EditContact from './EditContact/EditContact';
import {useState, useEffect} from 'react';
import axios from 'axios';
import { useNavigate } from "react-router-dom";

function Home({setUser}) {
  const [visibility, setVisibility] = useState(false);
  const [contacts, setContacts] = useState([]);
  const [formData, setFormData] = useState({});
  const [contactData, setContactData] = useState({});
  const [currentEdit, setCurrentEdit] = useState();
  const [shouldAdd, setShouldAdd] = useState(false);

  const navigate = useNavigate();

  useEffect(()=>{
    refreshList()
  },[])

  function onBackClick(){
    setVisibility(false);
    setCurrentEdit(null);
  }

  function refreshList() {
    const user = localStorage.getItem('user');
  
    // Make sure the user exists before sending the request
    if (!user) {
      alert("User not found. Please log in.");
      return;
    }
  
    axios.get('http://localhost:5000/contacts', {
      params: { user }  // Send user data as query parameter
    })
    .then(function (response) {
      const data = response['data'];
      if (data['state'] === 200) {
        setContacts(data['contacts']);
        console.log(data['contacts']);
      } else {
        alert("Unable to fetch contacts");
      }
    })
    .catch(function (error) {
      console.log(error);
    });
  }
  

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };
  

  const onAddSubmitClick = (e) => {
      e.preventDefault(); // Prevent page reload
      const user = localStorage.getItem('user');
      axios.post('http://localhost:5000/add', {
          ...formData,
          user: user
        })
        .then(function (response) {
          const data = response['data'];
  
          if(data['state'] === 200) {
            refreshList();
            setVisibility(false);
            setShouldAdd(false);
          }else{
            alert("Unable to add contact")
          }
        })
        .catch(function (error) {
          console.log(error);
        });
    };

  function onAddBtnClick(){
    // Clear the form fields when adding a new contact
    setFormData({
      name: '',
      phone: '',
      city: '',
      category: '',
      mailId: '',
      photoUrl: ''
    });
    setVisibility(true);
    setCurrentEdit(null);
  }

  const deleteContact = async (contactId) => {
    try {
      const response = await axios.delete(`http://localhost:5000/contacts/${contactId}`);
      if (response.status === 200) {
        refreshList();
        console.log("Contact deleted successfully");
      } else {
        alert("Failed to delete contact");
      }
    } catch (error) {
      console.error("There was an error deleting the contact:", error);
    }
  };

  function logoutHandler(){
    localStorage.removeItem('user');
    setUser(localStorage.getItem('user'))
    navigate("/"); // This should navigate to the login page or homepage
  }

  async function fetchContactData(contactId) {
    try {
      const user = localStorage.getItem('user');
      const response = await axios.get(`http://localhost:5000/contacts/${user}/${contactId}`);
      
      if (response.status === 200) {
        const data = response['data'];
        const contact = data['contactData']['contact'];
        
        // Update formData for the form to be pre-filled
        setFormData({
          name: contact.name || '',
          phone: contact.phone || '',
          city: contact.city || '',
          category: contact.category || '',
          mailId: contact.mailId || '',
          photoUrl: contact.photoUrl || ''
        });
  
        setContactData(contact); // Optional: if you need contactData separately
      } else {
        alert("Failed to fetch contact data");
      }
    } catch (error) {
      console.error("There was an error fetching the contact:", error);
    }
  }
  

  function handOnEditClick(contactId){
    console.log(contactId);
    fetchContactData(contactId);
    setCurrentEdit(contactId)
  }

  function handOnViewClick(contactId){
    console.log(contactId);
    fetchContactData(contactId);
    setCurrentEdit(contactId);
  }

  function onEditSubmitClick(){
      const user = localStorage.getItem('user');
      axios.post('http://localhost:5000/edit', {
          ...formData,
          user: user,
          contactId: currentEdit
        })
        .then(function (response) {
          const data = response['data'];
  
          if(data['state'] === 200) {
            refreshList();
            setVisibility(false);
            setShouldAdd(false)
          }else{
            alert("Unable to add contact")
          }
        })
        .catch(function (error) {
          console.log(error);
        });
  }

  return (
    <>
      <div lassNamess="container">
          <button className='logout-btn' onClick={logoutHandler}>Logout</button>
          <h2>Your Contacts</h2>
          <div id="contacts-container">
          {contacts.length ? (
            contacts.map((contact) => (
              <ContactCard
                key={contact._id}
                contactId={contact._id}
                contactName={contact.name}
                contactPhone={contact.phone}
                contactCity={contact.city}
                contactCategory={contact.category}
                contactPhoto={contact.photoUrl}
                contactMailId={contact.mailId}
                deleteContact={deleteContact}
                setVisibility={setVisibility}
                onEditClick={handOnEditClick}
                onViewClick={handOnViewClick}
              />
            ))
          ) : (
            <div className='no-contacts-msg'>No Contacts yet</div>
          )}
          </div>
    </div>
    <button className='add-contact' onClick={()=>{
      onAddBtnClick();
      setShouldAdd(true);
    }}>+</button>
    <EditContact shouldAdd = {shouldAdd} setShouldAdd = {setShouldAdd} formData={formData} contactData={contactData} onChange={handleChange} visibility={visibility} onBackClick={onBackClick} onAddSubmitClick={onAddSubmitClick} onEditSubmitClick={onEditSubmitClick}/>
    </>
  );
}

export default Home;
