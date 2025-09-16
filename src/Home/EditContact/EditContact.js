import './EditContact.css';

export default function EditContact({
  formData, 
  onBackClick, 
  onAddSubmitClick, 
  onEditSubmitClick, 
  visibility, 
  onChange,
  shouldAdd,
  setShouldAdd
}) {

  function onChangeHandler(e) {
    onChange(e);  // Passing the event to the parent for state update
  }

  return (
    <div className="edit-contact" style={{ display: visibility ? 'block' : 'none' }}>
      <div className="form-container">
        <h2 className="form-heading">Fill Details</h2>
        <form id="contactForm">
          <div className="input-box">
            <label htmlFor="name">Name:</label>
            <input
              type="text"
              id="name"
              name="name"
              onChange={onChangeHandler}
              value={formData.name || ''}
              required
            />
          </div>

          <div className="input-box">
            <label htmlFor="photo">Photo URL:</label>
            <input
              type="url"
              id="photo"
              name="photoUrl"
              onChange={onChangeHandler}
              value={formData.photoUrl || ''}
              required
            />
          </div>

          <div className="input-box">
            <label htmlFor="phone">Phone Number:</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              onChange={onChangeHandler}
              value={formData.phone || ''}
              required
            />
          </div>

          <div className="input-box">
            <label htmlFor="email">Mail ID:</label>
            <input
              type="email"
              id="email"
              name="mailId"
              onChange={onChangeHandler}
              value={formData.mailId || ''}
              required
            />
          </div>

          <div className="input-box">
            <label htmlFor="city">City:</label>
            <input
              type="text"
              id="city"
              name="city"
              onChange={onChangeHandler}
              value={formData.city || ''}
              required
            />
          </div>

          <div className="input-box">
            <label htmlFor="category">Category:</label>
            <select
              id="category"
              name="category"
              onChange={onChangeHandler}
              value={formData.category || ''}
              required
            >
              <option value="">Select Category</option>
              <option value="school">School Friend</option>
              <option value="college">College Friend</option>
              <option value="colleague">Colleague</option>
              <option value="relative">Relative</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <button
            type="button"
            onClick={shouldAdd ? onAddSubmitClick : onEditSubmitClick}
          >
            Save Contact
          </button>
          <button id="addAnother" onClick={()=>{
            onBackClick();
            setShouldAdd(false);
          }}>Cancel</button>
        </form>
      </div>
    </div>
  );
}
