import { v4 } from "uuid";
import React, { useState } from "react";
import ContactsList from "./ContactsList";

import styles from "./Contact.module.css";
import Modal from "./Modal";
import SearchInput from "./SearchInput";
import ContactForm from "./ContactForm";
import ActionButtons from "./ActionButtons";

function Contact() {
  const [modalOpen, setModalOpen] = useState(false); // آیا مدال باز است یا نه
  const [modalAction, setModalAction] = useState(null); // نوع عملیات: "delete" | "edit" | "bulkDelete"
  const [modalData, setModalData] = useState(null); // داده مورد نیاز، مثل id مخاطب

  const [edit, setEdit] = useState(false);
  const [alert, setAlert] = useState("");
  const [editId, setEditId] = useState();
  const [selected, setSelected] = useState(false);
  const [selectedBulk, setSelectedBulk] = useState([]);
  const [searchValue, setSearchValue] = useState("");
  const [contacts, setContacts] = useState([]);
  const [contact, setContact] = useState({
    name: "",
    lastName: "",
    email: "",
    phone: "",
  });
  const [errors, setErrors] = useState({
    name: "",
    lastName: "",
    email: "",
    phone: "",
  });

  const showAlert = (message) => {
    setAlert(message);
    setTimeout(() => {
      setAlert("");
    }, 2000);
  };

  const changeHandler = (event) => {
    const { name, value } = event.target;
    setContact((contact) => ({ ...contact, [name]: value }));

    const errorMessage = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: errorMessage }));
  };

  const validateField = (name, value) => {
    if (!value.trim()) return "پر کردن این فیلد الزامی است";

    if (name === "email" && !/^\S+@\S+\.\S+$/.test(value)) {
      return "ایمیل معتبر نیست";
    }

    if (name === "phone" && !/^\d+$/.test(value)) {
      return "شماره تلفن فقط شامل عدد باشد";
    }

    return "";
  };
  const submitHandler = () => {
    if (edit) {
      confirmAction("edit", editId);
    } else {
      addHandler();
    }
  };

  const addHandler = () => {
    if (
      !contact.name ||
      !contact.lastName ||
      !contact.email ||
      !contact.phone
    ) {
      showAlert("اطلاعات معتبر وارد کنید");
      return;
    }
    // setAlert("");

    const hasErrors = Object.values(errors).some((err) => err !== "");
    if (hasErrors) {
      showAlert("لطفاً خطاهای فرم را اصلاح کنید");
      return;
    }
    const newContact = { ...contact, id: v4() };
    setContacts((contacts) => [...contacts, newContact]);
    showAlert("مخاطب با موفقیت افزوده شد.");
    setContact({
      name: "",
      lastName: "",
      email: "",
      phone: "",
    });
  };

  const confirmAction = (action, id) => {
    setModalAction(action);
    setModalOpen(true);
    setModalData(id);
  };

  const handleDelete = (id) => {
    setContacts((prev) => prev.filter((contact) => contact.id !== id));
    showAlert("حذف با موفقیت انجام شد");
  };

  const handleBulkDelete = (ids) => {
    if (!ids || ids.length === 0) {
      showAlert("هیچ مخاطبی انتخاب نشده است");
      return;
    }
    setContacts((prev) => prev.filter((contact) => !ids.includes(contact.id)));
    setSelected(false);
    showAlert("حذف گروهی با موفقیت انجام شد");
  };

  const handleDeleteAll = () => {
    setContacts([]);
    showAlert("حذف همه مخاطبین با موفقیت انجام شد");
  };

  const handleEdit = (id) => {
    setContacts((prev) =>
      prev.map((item) => (item.id === id ? { ...contact, id } : item)),
    );
    setEdit(false);
    setEditId(null);
    setContact({ name: "", lastName: "", email: "", phone: "" });
    showAlert("ویرایش با موفقیت انجام شد");
  };

  const confirmHandler = () => {
    if (modalAction === "delete") handleDelete(modalData);
    else if (modalAction === "bulkDelete") handleBulkDelete(modalData);
    else if (modalAction === "deleteAll") handleDeleteAll();
    else if (modalAction === "edit") handleEdit(modalData);

    setModalOpen(false);
    setModalData(null);
    setModalAction(null);
  };

  const editHandler = (id) => {
    setEdit(true);
    setEditId(id);
    const contact = contacts.find((contact) => contact.id === id);
    setContact({
      name: contact.name,
      lastName: contact.lastName,
      email: contact.email,
      phone: contact.phone,
    });
  };

  const visibleContacts = contacts.filter(
    (contact) =>
      contact.name?.toLowerCase().includes(searchValue) ||
      contact.lastName?.toLowerCase().includes(searchValue) ||
      contact.email?.toLowerCase().includes(searchValue),
  );

  const bulkSelectedHandler = () => {
    setSelected((s) => !s);
    if (selected) setSelectedBulk([]);
  };

  const handleSelected = (id, checked) => {
    if (checked) {
      setSelectedBulk((prev) => [...prev, id]);
    } else {
      setSelectedBulk((prev) => prev.filter((itemId) => itemId !== id));
    }
  };

  return (
    <div className={styles.all}>
      <div className={styles.container}>
        <div className={styles.formSection}>
          <ContactForm
            contact={contact}
            errors={errors}
            changeHandler={changeHandler}
            onSubmit={submitHandler}
            isEdit={edit}
          />
          <div className={styles.alert}>{alert && <p>{alert}</p>}</div>
        </div>
        <div className={styles.listContacts}>
          <SearchInput
            searchValue={searchValue}
            setSearchValue={setSearchValue}
          />
          <ActionButtons
            confirmAction={confirmAction}
            bulkSelectedHandler={bulkSelectedHandler}
            selectedBulk={selectedBulk}
          />

          <ContactsList
            contacts={visibleContacts}
            confirmAction={confirmAction}
            editHandler={editHandler}
            selected={selected}
            handleSelected={handleSelected}
          />
        </div>
      </div>
      {modalOpen && (
        <Modal
          modalAction={modalAction}
          onConfirm={confirmHandler}
          onCancel={() => setModalOpen(false)}
        />
      )}
    </div>
  );
}
export default Contact;
