import styles from "./ContactItem.module.css";

import { RiDeleteBin6Line } from "react-icons/ri";
import { FaRegEdit } from "react-icons/fa";
import { FaPhone } from "react-icons/fa";
import { MdMarkEmailRead } from "react-icons/md";

function ContactItem({
  contact: { id, name, lastName, email, phone },
  confirmAction,
  editHandler,
  selected,
  handleSelected,
}) {

  return (
    <li className={styles.item}>
      {selected && (
        <input
          type="checkbox"
          className={styles.checkbox}
          onChange={(e) => handleSelected(id, e.target.checked)}
        />
      )}
        <div className={styles.name}> 
      <p>
        {name} {lastName}
      </p>
      </div>

      <div className={styles.email}>
        <span><MdMarkEmailRead className={styles.icon} color="#1a73e8" /></span>
        <p>{email}</p>
      </div>

      <div className={styles.phone}>
       <span><FaPhone className={styles.icon} color="#28a745"/></span> 
        <p>{phone}</p>
      </div>

      <div className={styles.actionButtons}>
        <button onClick={() => confirmAction('delete' , id)}>
          <RiDeleteBin6Line className={styles.icon} color="red"/>
        </button>
        <button onClick={() => editHandler(id)}>
          <FaRegEdit className={styles.icon} color="#007bff"/>
        </button>
      </div>
    </li>
  );
}

export default ContactItem;
