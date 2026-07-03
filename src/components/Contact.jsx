export default function Contact() {
  return (
    <section id="contact" className="contact">
      <p className="section-eyebrow">./contact</p>
      <div className="contact__terminal">
        <p>
          <span className="contact__prompt">$</span> contact --email{' '}
          <a href="mailto:your-email@example.com">your-email@example.com</a>
        </p>
        <p>
          <span className="contact__prompt">$</span> contact --github{' '}
          <a href="https://github.com/your-username" target="_blank" rel="noreferrer">
            github.com/your-username
          </a>
        </p>
        <p>
          <span className="contact__prompt">$</span> contact --linkedin{' '}
          <a
            href="https://linkedin.com/in/your-username"
            target="_blank"
            rel="noreferrer"
          >
            linkedin.com/in/your-username
          </a>
        </p>
      </div>
    </section>
  )
}
