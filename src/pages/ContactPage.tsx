import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import ContactForm from '@/components/sections/ContactForm'

const ContactPage = () => {
  return (
    <main>
      <Header />
      <div className="pt-24">
        <ContactForm />
      </div>
      <div className="h-[400px] w-full bg-slate-200">
        <iframe
          title="Localização ANEV Solar"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.197337060373!2d-46.6587428!3d-23.5614092!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c8da173f47%3A0x65c29a8d9d59939!2sAv.%20Paulista%20-%20Bela%20Vista%2C%20S%C3%A3o%20Paulo%20-%20SP!5e0!3m2!1spt-BR!2sbr!4v1710000000000!5m2!1spt-BR!2sbr"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
      <Footer />
    </main>
  )
}

export default ContactPage
