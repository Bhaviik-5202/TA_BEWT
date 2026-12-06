export default function ContactPage() {
  return (
    <section className="hero-box">
      <h1>Contact Us</h1>
      <p>Send us a message using the custom CSS styled form below.</p>
      <form>
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input id="name" type="text" placeholder="Your name" />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input id="email" type="email" placeholder="you@example.com" />
        </div>
        <div className="form-group">
          <label htmlFor="msg">Message</label>
          <textarea id="msg" rows={4} placeholder="Write your message..." />
        </div>
        <button type="button" className="btn-primary">
          Submit
        </button>
      </form>
    </section>
  );
}
