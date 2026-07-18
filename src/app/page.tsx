import Image from "next/image";
import ContactForm from "@/components/ContactForm";
import GalleryLightbox, { type GalleryItem } from "@/components/GalleryLightbox";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ParticlesBackground from "@/components/ParticlesBackground";
import ScrollRevealInit from "@/components/ScrollRevealInit";
import SiteFooter from "@/components/SiteFooter";

const GALLERY_ITEMS: GalleryItem[] = [
  {
    thumb: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600&q=85",
    full: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=1200&q=90",
    alt: "Gold necklace display",
    ariaLabel: "Open gold necklace image in lightbox",
  },
  {
    thumb: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=600&q=85",
    full: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=1200&q=90",
    alt: "Elegant pearl earrings",
    ariaLabel: "Open pearl earrings image in lightbox",
  },
  {
    thumb: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&q=85",
    full: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=1200&q=90",
    alt: "Diamond engagement ring",
    ariaLabel: "Open diamond ring image in lightbox",
  },
  {
    thumb: "https://images.unsplash.com/photo-1630019852942-f89202989a59?w=600&q=85",
    full: "https://images.unsplash.com/photo-1630019852942-f89202989a59?w=1200&q=90",
    alt: "Gold hoop earrings",
    ariaLabel: "Open gold earrings image in lightbox",
  },
  {
    thumb: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=600&q=85",
    full: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=1200&q=90",
    alt: "Gold jewellery set",
    ariaLabel: "Open gold jewellery set image in lightbox",
  },
  {
    thumb: "https://images.unsplash.com/photo-1588444837495-c6cfeb53f32d?w=600&q=85",
    full: "https://images.unsplash.com/photo-1588444837495-c6cfeb53f32d?w=1200&q=90",
    alt: "Luxury jewellery arrangement",
    ariaLabel: "Open luxury jewellery image in lightbox",
  },
];

export default function Home() {
  return (
    <>
      <ParticlesBackground />
      <ScrollRevealInit />
      <Header />
      <main>
        <Hero />

        <section className="section about reveal" id="about">
          <div className="container about-grid">
            <div className="about-media reveal-item">
              <Image
                src="https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=900&q=85"
                alt="Luxury jewellery showroom interior"
                width={900}
                height={1100}
                sizes="(max-width: 992px) 100vw, 50vw"
              />
              <div className="about-media-frame" />
            </div>
            <div className="about-copy reveal-item">
              <span className="section-eyebrow">Our Heritage</span>
              <h2 className="section-title">A Legacy of Trust &amp; Craftsmanship</h2>
              <p className="about-text">
                For generations, Siraj Jewellers has been synonymous with purity, artistry, and
                unwavering integrity. We curate and craft pieces that honour tradition while
                embracing refined contemporary design—each creation a testament to meticulous
                workmanship.
              </p>
              <p className="about-text">
                Every gold article is <strong>BIS hallmarked</strong>, assuring you of certified
                purity. Our bridal collections are designed to make your most cherished moments
                shine, with custom options tailored to your vision. From heirloom-worthy necklaces
                to delicate everyday elegance, we stand behind every piece with the promise of
                authenticity and lasting beauty.
              </p>
              <ul className="about-list">
                <li>Heritage of excellence in fine jewellery</li>
                <li>BIS hallmarked gold &amp; certified quality</li>
                <li>Custom bridal designs by master artisans</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="section collections reveal" id="collections">
          <div className="container">
            <div className="section-head reveal-item">
              <span className="section-eyebrow">Curated For You</span>
              <h2 className="section-title">Our Collections</h2>
              <p className="section-lead">
                Discover ranges crafted for celebrations, weddings, and everyday sophistication.
              </p>
            </div>
            <div className="collection-cards">
              <article className="collection-card reveal-item">
                <div className="collection-card-media">
                  <Image
                    src="https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=85"
                    alt="Gold jewellery collection"
                    width={800}
                    height={600}
                    sizes="(max-width: 992px) 100vw, 33vw"
                  />
                </div>
                <div className="collection-card-body">
                  <h3>Gold Jewellery</h3>
                  <p>
                    Timeless 22K and 18K creations—from classic chains to statement pieces that
                    define elegance.
                  </p>
                  <a href="#contact" className="btn btn-text">
                    View Collection
                  </a>
                </div>
              </article>
              <article className="collection-card reveal-item">
                <div className="collection-card-media">
                  <Image
                    src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=85"
                    alt="Bridal jewellery collection"
                    width={800}
                    height={600}
                    sizes="(max-width: 992px) 100vw, 33vw"
                  />
                </div>
                <div className="collection-card-body">
                  <h3>Bridal Collection</h3>
                  <p>
                    Regal sets, haar, and bespoke bridal suites designed for your once-in-a-lifetime
                    celebration.
                  </p>
                  <a href="#contact" className="btn btn-text">
                    View Collection
                  </a>
                </div>
              </article>
              <article className="collection-card reveal-item">
                <div className="collection-card-media">
                  <Image
                    src="https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=800&q=85"
                    alt="Silver jewellery collection"
                    width={800}
                    height={600}
                    sizes="(max-width: 992px) 100vw, 33vw"
                  />
                </div>
                <div className="collection-card-body">
                  <h3>Silver Jewellery</h3>
                  <p>
                    Refined sterling silver artistry—temple motifs, contemporary lines, and gifts of
                    lasting charm.
                  </p>
                  <a href="#contact" className="btn btn-text">
                    View Collection
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="section gallery-section reveal" id="gallery">
          <div className="container">
            <div className="section-head reveal-item">
              <span className="section-eyebrow">In The Spotlight</span>
              <h2 className="section-title">Gallery</h2>
              <p className="section-lead">
                A glimpse of our finest craftsmanship—click any image to view in detail.
              </p>
            </div>
            <GalleryLightbox items={GALLERY_ITEMS} />
          </div>
        </section>

        <section className="section offers reveal" id="offers">
          <div className="container">
            <div className="offer-banner reveal-item">
              <div className="offer-badge" aria-hidden>
                <span className="offer-badge-inner">Limited</span>
              </div>
              <div className="offer-content">
                <span className="section-eyebrow light">Wedding &amp; Festive Season</span>
                <h2 className="offer-title">Celebrate With Exclusive Bridal Offers</h2>
                <p className="offer-text">
                  Enjoy special pricing on selected bridal sets, complimentary polishing on gold
                  purchases, and personalised design consultations for your big day. Visit us or
                  enquire on WhatsApp for this season’s curated offers.
                </p>
                <a
                  href="https://wa.me/919948356838?text=Hello%2C%20I%27d%20like%20to%20know%20more%20about%20your%20festive%20and%20bridal%20offers."
                  className="btn btn-primary btn-on-dark"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Enquire About Offers
                </a>
              </div>
              <div className="offer-visual">
                <Image
                  src="https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=700&q=85"
                  alt="Featured bridal jewellery"
                  width={700}
                  height={500}
                  sizes="(max-width: 992px) 100vw, 40vw"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="section trust reveal" id="trust">
          <div className="container">
            <div className="section-head reveal-item">
              <span className="section-eyebrow">Why Choose Us</span>
              <h2 className="section-title">Our Promise</h2>
            </div>
            <div className="trust-grid">
              <div className="trust-block reveal-item">
                <div className="trust-icon" aria-hidden>
                  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <path d="M9 12l2 2 4-4" />
                  </svg>
                </div>
                <h3>BIS Hallmarked Gold</h3>
                <p>Certified purity on every gold purchase for complete peace of mind.</p>
              </div>
              <div className="trust-block reveal-item">
                <div className="trust-icon" aria-hidden>
                  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                </div>
                <h3>Certified Diamonds</h3>
                <p>Authentic stones with documentation you can trust.</p>
              </div>
              <div className="trust-block reveal-item">
                <div className="trust-icon" aria-hidden>
                  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                </div>
                <h3>Custom Bridal Designs</h3>
                <p>Bespoke creations tailored to your vision and occasion.</p>
              </div>
              <div className="trust-block reveal-item">
                <div className="trust-icon" aria-hidden>
                  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </div>
                <h3>Trusted by 1000+ Happy Customers</h3>
                <p>A community that chooses us for weddings, festivals, and heirlooms.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section testimonials reveal" id="testimonials">
          <div className="container">
            <div className="section-head reveal-item">
              <span className="section-eyebrow">Kind Words</span>
              <h2 className="section-title">Testimonials</h2>
            </div>
            <div className="testimonial-grid">
              <blockquote className="testimonial-card reveal-item">
                <div className="testimonial-photo">
                  <Image
                    src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=85"
                    alt="Priya Sharma"
                    width={80}
                    height={80}
                  />
                </div>
                <p className="testimonial-quote">
                  “Our bridal set from Siraj Jewellers was beyond expectations—the craftsmanship and
                  the warmth of the team made our wedding shopping truly special.”
                </p>
                <cite className="testimonial-name">Priya Sharma</cite>
                <span className="testimonial-role">Hyderabad</span>
              </blockquote>
              <blockquote className="testimonial-card reveal-item">
                <div className="testimonial-photo">
                  <Image
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=85"
                    alt="Arjun Reddy"
                    width={80}
                    height={80}
                  />
                </div>
                <p className="testimonial-quote">
                  “Hallmark assurance and honest guidance. I’ve returned for every festival—for gold
                  and silver, they never disappoint.”
                </p>
                <cite className="testimonial-name">Arjun Reddy</cite>
                <span className="testimonial-role">Nampally</span>
              </blockquote>
              <blockquote className="testimonial-card reveal-item">
                <div className="testimonial-photo">
                  <Image
                    src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=85"
                    alt="Fatima Begum"
                    width={80}
                    height={80}
                  />
                </div>
                <p className="testimonial-quote">
                  “They customised my mother’s necklace into a modern heirloom. Elegant, patient, and
                  truly premium service.”
                </p>
                <cite className="testimonial-name">Fatima Begum</cite>
                <span className="testimonial-role">Mallepally</span>
              </blockquote>
            </div>
          </div>
        </section>

        <section className="section contact reveal" id="contact">
          <div className="container contact-grid">
            <div className="contact-info reveal-item">
              <span className="section-eyebrow">Visit Us</span>
              <h2 className="section-title">Contact</h2>
              <address className="contact-address">
                <a
                  href="https://maps.app.goo.gl/AamRrsaRcKKE78qp8"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Siraj Jewellers, Jamia Masjid, 11-3-713/2, Bazar Ghat, New Mallepally, Hyderabad,
                  Telangana 500001
                </a>
              </address>
              <p className="contact-line">
                <a href="tel:+919948356838">+91 99483 56838</a>
              </p>
              <div className="map-wrap">
                <iframe
                  title="Siraj Jewellers — Bazar Ghat, New Mallepally, Hyderabad"
                  src="https://www.google.com/maps?q=Siraj+Jewellers,+Jamia+Masjid,+11-3-713/2,+Bazar+Ghat,+New+Mallepally,+Hyderabad,+Telangana+500001&output=embed"
                  width={600}
                  height={320}
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
            <div className="contact-form-wrap reveal-item">
              <h3 className="form-title">Send a Message</h3>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
