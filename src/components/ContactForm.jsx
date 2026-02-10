import styles from "./ContactForm.module.css";
import inputs from "../constants/inputs";

function ContactForm({ contact, errors, changeHandler, onSubmit, isEdit }) {
  return (
    <>
      <div className={styles.form}>
        {inputs.map((input, index) => (
          <div key={index} className={styles.inputWrapper}>
            <input
              key={index}
              type={input.type}
              placeholder={input.placeholder}
              name={input.name}
              onChange={changeHandler}
              value={contact[input.name]}
            />
            <div className={styles.errorDiv}>
              {errors[input.name] && (
                <p className={styles.error}>{errors[input.name]}</p>
              )}
            </div>
          </div>
        ))}
      </div>
      <button onClick={onSubmit}>{isEdit ? "ویرایش" : "افزودن مخاطب"}</button>
    </>
  );
}

export default ContactForm;
