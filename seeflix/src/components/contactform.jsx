function ContactForm() {
  return (
    <form className="contact-form">
      <input placeholder="Name" />
      <input placeholder="Email" />
      <textarea placeholder="Message"></textarea>
      <button type="submit">Send</button>
    </form>
  );
}

export default ContactForm;
