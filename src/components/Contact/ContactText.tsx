interface ContactContent {
  paragraph: string;
}

const contactContent: ContactContent = {
  paragraph:
    "Have a question about my services or want to get started on your design project? I am here to help! Fill out the contact form below and I will get back to you within 24 hours. Alternatively, you can reach out via phone or email. I can't wait to hear from you!",
};

export default function ContactText() {
  return (
    <div className="contact-text">
      <p>{contactContent.paragraph}</p>
    </div>
  );
}
