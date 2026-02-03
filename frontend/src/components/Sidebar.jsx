import './Sidebar.css';

export default function Sidebar() {
  const navItems = [
    { label: 'Feed', active: true },
    { label: 'Explore' },
    { label: 'Marketplace' },
    { label: 'Groups' },
    { label: 'My favorites' },
    { label: 'Messages' },
    { label: 'Settings' }
  ];

  const contacts = [
    { name: 'Julia Clarke', city: 'New York, USA' },
    { name: 'Mark Steffine', city: 'Sydney, Australia' },
    { name: 'Sara Cliene', city: 'Tokyo, Japan' },
    { name: 'Trinity Sipson', city: 'Chicago, USA' },
    { name: 'Amy Ruth', city: 'Dubai, UAE' },
    { name: 'George Thompson', city: 'Seattle, USA' }
  ];

  return (
    <aside className="panel sidebar">
      <div className="brand">Scrolllink</div>
      <nav className="menu">
        {navItems.map((item) => (
          <button
            key={item.label}
            className={`menu-item ${item.active ? 'active' : ''}`}
            type="button"
          >
            {item.label}
          </button>
        ))}
      </nav>
      <div className="section-title">My Contacts</div>
      <div className="contact-list">
        {contacts.map((contact) => (
          <div key={contact.name} className="contact">
            <div className="avatar" aria-hidden="true" />
            <div>
              <div className="contact-name">{contact.name}</div>
              <div className="contact-city">{contact.city}</div>
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}
