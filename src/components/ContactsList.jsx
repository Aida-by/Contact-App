import ContactItem from "./ContactItem";
import styles from './ContactList.module.css'

function ContactsList({ contacts, confirmAction , editHandler ,selected , handleSelected}) {
  return (
    <div className={styles.container}>
      <h3>لیست مخاطبین</h3>

      {contacts.length ? (
        <ul  className={styles.contacts}>
          {contacts.map((contact) => (
            <ContactItem
              key={contact.id}
              contact={contact}
              confirmAction={confirmAction}
              editHandler={editHandler}
              selected={selected}
              handleSelected={handleSelected}

            />
          ))}
        </ul>
      ) : (
        <p  className={styles.message}>مخاطب یافت نشد</p>
      )}
    </div>
  );
}

export default ContactsList;
