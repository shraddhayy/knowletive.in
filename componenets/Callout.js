export default function Callout() {
  return (
    <main>

      <section className="hero">
        <h1>Build Your Digital Future</h1>
        <p>We create modern websites and applications</p>
        <button className="cta">Get Started</button>
      </section>

      <section className="services">
        <h2>Our Services</h2>

        <div className="service-box">
          <h3>Web Development</h3>
          <p>Modern responsive websites</p>
        </div>

        <div className="service-box">
          <h3>UI Design</h3>
          <p>Beautiful user interfaces</p>
        </div>
      </section>

      <section className="contact">
        <h2>Contact Us</h2>

        <form>
          <input type="text" placeholder="Name" />
          <input type="email" placeholder="Email" />
          <textarea placeholder="Message"></textarea>
          <button className="cta">Send Message</button>
        </form>
      </section>

    </main>
  );
}