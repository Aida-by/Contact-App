import styles from './ActionButtons.module.css'

function ActionButtons({confirmAction , bulkSelectedHandler , selectedBulk}) {
  return (
      <div className={styles.action}>
               <button
                 className={styles.deleteAll}
                 onClick={() => confirmAction("deleteAll")}
               >
                 حذف همه
               </button>
               <button className={styles.bulkDeletebtn} onClick={bulkSelectedHandler}>
                 انتخاب گروهی
               </button>
               <button
                 disabled={!selectedBulk.length}
                 className={styles.bulkDeletebtn}
                 onClick={() => confirmAction("bulkDelete", selectedBulk)}
               >
                 حذف گروهی
               </button>
             </div>
  )
}

export default ActionButtons