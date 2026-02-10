import styles from "./Modal.module.css";

function Modal({ modalAction, onConfirm, onCancel }) {
  let message = "";

  if (modalAction === "delete") {
    message = "آیا از حذف این مورد اطمینان دارید؟";
  } else if (modalAction === "bulkDelete") {
    message = "آیا از حذف گروهی موارد انتخاب‌شده اطمینان دارید؟";
  } else if (modalAction === "edit") {
    message = "آیا از ویرایش این مورد اطمینان دارید؟";
  } else if (modalAction === "deleteAll") {
    message = "آیا از حذف همه مخاطبین اطمینان دارید؟";
  }

  return (
    <div className={styles.modal} onClick={onCancel}>
      <div onClick={(e) => e.stopPropagation()}>
        <p>{message}</p>
        <div>
          <button onClick={onConfirm} className={styles.confirm}>
            بله
          </button>
          <button onClick={onCancel} className={styles.cancel}>
            خیر
          </button>
        </div>
      </div>
    </div>
  );
}

export default Modal;
