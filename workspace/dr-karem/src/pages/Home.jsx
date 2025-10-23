import { useEffect } from 'react'
import { Link } from 'react-router-dom'

function useLanguageSwitcher() {
  useEffect(() => {
    const langSwitcher = document.getElementById('lang-switcher')
    const body = document.body

    function updateLanguage(lang) {
      document.querySelectorAll('[data-ar], [data-en], .logo').forEach((element) => {
        const arText = element.getAttribute('data-ar')
        const enText = element.getAttribute('data-en')
        const logo = element.classList?.contains('logo')
        if (lang === 'en') {
          if (arText && enText) element.textContent = enText
          if (logo) element.innerHTML = element.innerHTML.replace('DR.KAREM', 'DR.KAREM')
        } else {
          if (arText && enText) element.textContent = arText
          if (logo) element.innerHTML = element.innerHTML.replace('DR.KAREM', 'DR.KAREM')
        }
      })
      const switcherTextSpan = langSwitcher?.querySelector('span')
      if (lang === 'en') {
        body.classList.add('en')
        langSwitcher?.setAttribute('data-current-lang', 'en')
        if (switcherTextSpan) switcherTextSpan.textContent = 'العربية'
      } else {
        body.classList.remove('en')
        langSwitcher?.setAttribute('data-current-lang', 'ar')
        if (switcherTextSpan) switcherTextSpan.textContent = 'English'
      }
    }

    const currentLang = langSwitcher?.getAttribute('data-current-lang') || 'ar'
    updateLanguage(currentLang)
    const click = () => {
      const current = langSwitcher?.getAttribute('data-current-lang') || 'ar'
      const next = current === 'ar' ? 'en' : 'ar'
      updateLanguage(next)
    }
    langSwitcher?.addEventListener('click', click)
    return () => langSwitcher?.removeEventListener('click', click)
  }, [])
}

function Navbar() {
  return (
    <nav>
      <h1 className="logo">DR.KAREM <span><i className="fa-solid fa-tooth"></i></span></h1>
      <ul className="nav-links">
        <li><a className="home" href="#home-section" data-ar="الرئيسية" data-en="Home">الرئيسية</a></li>
        <li><Link to="/about" data-ar="عن الطبيب" data-en="About">عن الطبيب</Link></li>
        <li><Link to="/services" data-ar="الخدمات" data-en="Services">الخدمات</Link></li>
        <li><Link to="/booking" data-ar="حجز موعد" data-en="Book Appointment">حجز موعد</Link></li>
        <li><a href="#testimonials-section" data-ar="اراء العملاء" data-en="Testimonials">اراء العملاء</a></li>
        <li><a href="#contact-section" data-ar="تواصل" data-en="Contact">تواصل</a></li>
      </ul>
      <div className="btns">
        <button className="lang-switcher" id="lang-switcher" data-current-lang="ar"><i className="fa-solid fa-globe"></i> <span data-ar="English" data-en="العربية">English</span></button>
      </div>
      <div className="menu-btn"><i className="fa-solid fa-bars"></i></div>
    </nav>
  )
}

function Footer() {
  return (
    <footer>
      <div className="container">
        <p data-ar="© 2025 د. كريم عبدالله. جميع الحقوق محفوظة." data-en="© 2025 Dr. Karim Abdullah. All Rights Reserved.">© 2025 د. كريم عبدالله. جميع الحقوق محفوظة.</p>
      </div>
    </footer>
  )
}

export default function Home() {
  useLanguageSwitcher()
  useEffect(() => {
    // mobile menu toggle
    const btn = document.querySelector('.menu-btn')
    const ul = document.querySelector('nav ul')
    const click = () => ul?.classList.toggle('active')
    btn?.addEventListener('click', click)
    return () => btn?.removeEventListener('click', click)
  }, [])

  useEffect(() => {
    // counters when visible
    const counters = document.querySelectorAll('.number')
    const speed = 200
    function startCounter(counter) {
      const target = +counter.getAttribute('data-goal')
      let count = 0
      const isPlus = counter.textContent.trim().endsWith('+')
      const updateCount = () => {
        const increment = target / speed
        if (count < target) {
          count += increment
          let displayValue = Math.ceil(count)
          if (displayValue > target) displayValue = target
          counter.innerText = displayValue + (isPlus ? '+' : '')
          setTimeout(updateCount, 1)
        } else {
          counter.innerText = target + (isPlus ? '+' : '')
        }
      }
      updateCount()
    }
    const observer = new IntersectionObserver(
      (entries, ob) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            startCounter(entry.target)
            ob.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.5 },
    )
    counters.forEach((c) => observer.observe(c))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <header>
        <Navbar />
        <div className="Home-Page" id="home-section" data-aos="fade-up">
          <div className="txt">
            <h1 data-ar="د. كريم عبدالله – استشاري طب وجراحة الفم والأسنان" data-en="Dr. Karim Abdullah – Consultant of Oral and Dental Surgery">د. كريم عبدالله – استشاري طب وجراحة الفم والأسنان</h1>
            <p data-ar="نقدم لك خدمات طب الأسنان المتكاملة بأحدث التقنيات لضمان صحة فمك وابتسامة أكثر إشراقًا. احجز موعدك الآن مع د. كريم عبدالله في عيادتنا الكائنة بوسط القاهرة" data-en="We offer comprehensive dental services with the latest technologies to ensure your oral health and a brighter smile. Book your appointment now with Dr. Karim Abdullah at our clinic in downtown Cairo.">نقدم لك خدمات طب الأسنان المتكاملة بأحدث التقنيات بأحدث التقنيات لضمان صحة فمك وابتسامة أكثر إشراقًا. احجز موعدك الآن مع د. كريم عبدالله في عيادتنا الكائنة بوسط القاهرة</p>
            <div className="static">
              <section className="sec">
                <div className="numm">
                  <h2 className="number" data-goal="800">800+</h2>
                  <span data-ar="عدد المواعيد شهريًا" data-en="Monthly Appointments">عدد المواعيد شهريًا</span>
                </div>
                <div className="numm">
                  <h2 className="number" data-goal="3">3+</h2>
                  <span data-ar="عدد الفروع" data-en="Branches">عدد الفروع</span>
                </div>
                <div className="numm">
                  <h2 className="number" data-goal="3500">3500+</h2>
                  <span data-ar="عدد الحالات المعالجة" data-en="Treated Cases">عدد الحالات المعالجة</span>
                </div>
                <div className="numm">
                  <h2 className="number" data-goal="15">15+</h2>
                  <span data-ar="عدد سنوات الخبرة" data-en="Years of Experience">عدد سنوات الخبرة</span>
                </div>
              </section>
            </div>
            <div className="btn">
              <Link className="primary-btn" to="/booking" data-ar="احجز موعد" data-en="Book Appointment">احجز موعد <i className="fa-solid fa-calendar-days"></i></Link>
            </div>
          </div>
        </div>
      </header>

      <section className="about-section" id="about-section">
        <div className="container">
          <h2 className="section-title" data-aos="fade-right" data-ar="من هو د. كريم عبدالله؟" data-en="Who is Dr. Karim Abdullah?">من هو د. كريم عبدالله؟</h2>
          <div className="about-content">
            <div className="about-image" data-aos="zoom-in">
              <img src="/doctor.png" alt="صورة د. كريم عبدالله" />
            </div>
            <div className="about-text" data-aos="fade-left">
              <h3 data-ar="خبرة تمتد لأكثر من 15 عاماً في طب الأسنان التجميلي والجراحي." data-en="Over 15 years of experience in cosmetic and surgical dentistry.">خبرة تمتد لأكثر من 15 عاماً في طب الأسنان التجميلي والجراحي.</h3>
              <p data-ar="د. كريم عبدالله هو استشاري متخصص حاصل على درجة الدكتوراه في جراحة الفم وزراعة الأسنان، ويتمتع بخبرة واسعة في تطبيق أحدث البروتوكولات العلاجية العالمية. هدفنا هو تقديم رعاية طبية عالية الجودة تتسم بالدقة والراحة." data-en="Dr. Karim Abdullah is a specialized consultant with a Ph.D. in Oral Surgery and Dental Implants. He has vast experience applying the latest international treatment protocols. Our goal is to provide high-quality medical care characterized by precision and comfort.">د. كريم عبدالله هو استشاري متخصص حاصل على درجة الدكتوراه في جراحة الفم وزراعة الأسنان، ويتمتع بخبرة واسعة في تطبيق أحدث البروتوكولات العلاجية العالمية. هدفنا هو تقديم رعاية طبية عالية الجودة تتسم بالدقة والراحة.</p>
              <ul>
                <li data-ar="شهادة البورد الأوروبي في زراعة الأسنان." data-en="European Board Certification in Dental Implants."><i className="fa-solid fa-circle-check"></i> شهادة البورد الأوروبي في زراعة الأسنان.</li>
                <li data-ar="متخصص في تصميم الابتسامة (هوليوود سمايل)." data-en="Specialist in Smile Design (Hollywood Smile)."><i className="fa-solid fa-circle-check"></i> متخصص في تصميم الابتسامة (هوليوود سمايل).</li>
                <li data-ar="عضو الجمعية الدولية لطب الأسنان التجميلي." data-en="Member of the International Society of Cosmetic Dentistry."><i className="fa-solid fa-circle-check"></i> عضو الجمعية الدولية لطب الأسنان التجميلي.</li>
                <li data-ar="عيادات مجهزة بأحدث أجهزة الليزر والأشعة ثلاثية الأبعاد." data-en="Clinics equipped with the latest laser and 3D imaging devices."><i className="fa-solid fa-circle-check"></i> عيادات مجهزة بأحدث أجهزة الليزر والأشعة ثلاثية الأبعاد.</li>
              </ul>
              <a className="primary-btn" href="#services-section" data-ar="اكتشف خدماتنا" data-en="Discover Our Services">اكتشف خدماتنا <i className="fa-solid fa-arrow-left"></i></a>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section" id="booking-section">
        <div className="container" data-aos="zoom-in">
          <h2 data-ar="احجز موعدك الآن لابتسامة صحية ومشرقة" data-en="Book Your Appointment Now for a Healthy, Bright Smile">احجز موعدك الآن لابتسامة صحية ومشرقة</h2>
          <p data-ar="استفد من خبرة د. كريم عبدالله بأحدث التقنيات العالمية. لنبدأ رحلة ابتسامتك الجديدة." data-en="Benefit from Dr. Karim Abdullah's expertise and the latest global technologies. Let's start your new smile journey.">استفد من خبرة د. كريم عبدالله بأحدث التقنيات العالمية. لنبدأ رحلة ابتسامتك الجديدة.</p>
          <Link to="/booking" className="primary-btn" data-ar="تأكيد الحجز" data-en="Confirm Booking by Phone"><i className="fa-solid fa-phone"></i> تأكيد الحجز عبر الهاتف</Link>
        </div>
      </section>

      <section className="how-to-book-section">
        <div className="container">
          <h2 className="section-title" data-aos="fade-up" data-ar="خطوات بسيطة للحجز" data-en="Simple Booking Steps">خطوات بسيطة للحجز</h2>
          <p className="section-subtitle" data-aos="fade-up" data-ar="نظام حجز مبسط ومريح لضمان وقتك." data-en="A simple and convenient booking system to respect your time.">نظام حجز مبسط ومريح لضمان وقتك.</p>
          <div className="booking-steps-grid">
            <div className="step-card" data-aos="fade-right" data-aos-delay="100">
              <i className="fa-solid fa-id-card-clip"></i>
              <h4 data-ar="1. اختر الخدمة" data-en="1. Choose a Service">1. اختر الخدمة</h4>
              <p data-ar="حدد الخدمة المطلوبة (تجميل، زراعة، علاج...)." data-en="Select the required service (cosmetic, implant, treatment...).">حدد الخدمة المطلوبة (تجميل، زراعة، علاج...).</p>
              <i className="fa-solid fa-arrow-left step-arrow"></i>
            </div>
            <div className="step-card" data-aos="fade-right" data-aos-delay="300">
              <i className="fa-solid fa-calendar-check"></i>
              <h4 data-ar="2. حدد الموعد" data-en="2. Select Time & Date">2. حدد الموعد</h4>
              <p data-ar="اطلب الموعد المناسب من الأوقات المتاحة." data-en="Request a suitable time from the available slots.">اطلب الموعد المناسب من الأوقات المتاحة.</p>
              <i className="fa-solid fa-arrow-left step-arrow"></i>
            </div>
            <div className="step-card" data-aos="fade-right" data-aos-delay="500">
              <i className="fa-solid fa-check-to-slot"></i>
              <h4 data-ar="3. تأكيد الزيارة" data-en="3. Confirm Visit">3. تأكيد الزيارة</h4>
              <p data-ar="سيتم التواصل معك لتأكيد التفاصيل النهائية." data-en="You will be contacted to confirm the final details.">سيتم الاتصال بك لتأكيد التفاصيل النهائية.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="services-section" id="services-section">
        <div className="container">
          <h2 className="section-title" data-aos="fade-left" data-ar="خدماتنا الطبية المتكاملة" data-en="Our Integrated Medical Services"><i className="fa-solid fa-star-of-life"></i> خدماتنا الطبية المتكاملة</h2>
          <p className="section-subtitle" data-aos="fade-right" data-ar="نقدم مجموعة شاملة من خدمات طب الأسنان التي تلبي كافة احتياجاتك العلاجية والتجميلية." data-en="We offer a comprehensive range of dental services covering all your therapeutic and cosmetic needs.">نقدم مجموعة شاملة من خدمات طب الأسنان التي تلبي كافة احتياجاتك العلاجية والتجميلية.</p>
          <div className="services-grid">
            <div className="service-card" data-aos="zoom-in-up" data-aos-delay="100">
              <i className="fa-solid fa-syringe"></i>
              <h4 data-ar="علاج وحشو العصب" data-en="Root Canal Treatment">علاج وحشو العصب</h4>
              <p data-ar="أحدث تقنيات حشو وعلاج الجذور لإنقاذ الأسنان المتضررة بأقل ألم ممكن." data-en="Latest filling and root canal techniques to save damaged teeth with minimal pain.">أحدث تقنيات حشو وعلاج الجذور لإنقاذ الأسنان المتضررة بأقل ألم ممكن.</p>
              <a href="#" data-ar="اقرأ المزيد" data-en="Read More">اقرأ المزيد</a>
            </div>
            <div className="service-card" data-aos="zoom-in-up" data-aos-delay="200">
              <i className="fa-solid fa-spray-can-sparkles"></i>
              <h4 data-ar="تبييض وتنظيف الأسنان" data-en="Teeth Whitening & Cleaning">تبييض وتنظيف الأسنان</h4>
              <p data-ar="إزالة التصبغات والجير بأجهزة الموجات فوق الصوتية والليزر لابتسامة ناصعة." data-en="Removal of stains and tartar with ultrasonic and laser devices for a bright smile.">إزالة التصبغات والجير بأجهزة الموجات فوق الصوتية والليزر لابتسامة ناصعة.</p>
              <a href="#" data-ar="اقرأ المزيد" data-en="Read More">اقرأ المزيد</a>
            </div>
            <div className="service-card" data-aos="zoom-in-up" data-aos-delay="300">
              <i className="fa-solid fa-people-arrows"></i>
              <h4 data-ar="زراعة الأسنان" data-en="Dental Implants">زراعة الأسنان</h4>
              <p data-ar="تعويض الأسنان المفقودة بتقنيات زراعة دقيقة وسريعة وبضمان مدى الحياة." data-en="Replacing missing teeth with precise, fast implant techniques and a lifetime guarantee.">تعويض الأسنان المفقودة بتقنيات زراعة دقيقة وسريعة وبضمان مدى الحياة.</p>
              <a href="#" data-ar="اقرأ المزيد" data-en="Read More">اقرأ المزيد</a>
            </div>
            <div className="service-card" data-aos="zoom-in-up" data-aos-delay="400">
              <i className="fa-solid fa-tooth"></i>
              <h4 data-ar="فينير ولومينير" data-en="Veneers and Lumineers">فينير ولومينير</h4>
              <p data-ar="تركيب القشور الخزفية التجميلية لتصحيح شكل ولون الأسنان الأمامية." data-en="Applying cosmetic porcelain veneers to correct the shape and color of front teeth.">تركيب القشور الخزفية التجميلية لتصحيح شكل ولون الأسنان الأمامية.</p>
              <a href="#" data-ar="اقرأ المزيد" data-en="Read More">اقرأ المزيد</a>
            </div>
            <div className="service-card" data-aos="zoom-in-up" data-aos-delay="500">
              <i className="fa-solid fa-scissors"></i>
              <h4 data-ar="جراحة الفم واللثة" data-en="Oral and Gum Surgery">جراحة الفم واللثة</h4>
              <p data-ar="إجراءات قلع الأسنان المطمورة وعلاج تراجع اللثة بدقة عالية." data-en="Procedures for extracting impacted teeth and treating gum recession with high precision.">إجراءات قلع الأسنان المطمورة وعلاج تراجع اللثة بدقة عالية.</p>
              <a href="#" data-ar="اقرأ المزيد" data-en="Read More">اقرأ المزيد</a>
            </div>
            <div className="service-card" data-aos="zoom-in-up" data-aos-delay="600">
              <i className="fa-solid fa-child"></i>
              <h4 data-ar="طب أسنان الأطفال" data-en="Pediatric Dentistry">طب أسنان الأطفال</h4>
              <p data-ar="رعاية متخصصة لأسنان الأطفال وحشوات وقائية وعلاج تسوس الأسنان اللبنية." data-en="Specialized care for children's teeth, protective fillings, and treatment of deciduous tooth decay.">رعاية متخصصة لأسنان الأطفال وحشوات وقائية وعلاج تسوس الأسنان اللبنية.</p>
              <a href="#" data-ar="اقرأ المزيد" data-en="Read More">اقرأ المزيد</a>
            </div>
          </div>
        </div>
      </section>

      <section className="testimonials-section" id="testimonials-section">
        <div className="container">
          <h2 className="section-title" data-aos="fade-up" data-ar="ماذا يقول عملاؤنا؟" data-en="What Our Clients Say"><i className="fa-solid fa-quote-right"></i> ماذا يقول عملاؤنا؟</h2>
          <div className="testimonials-grid">
            <div className="testimonial-card" data-aos="fade-up" data-aos-delay="100">
              <p data-ar="&quot;تجربة ممتازة في زراعة الأسنان. د. كريم وفريقه محترفون للغاية، والنتائج فاقت توقعاتي. أشعر الآن بثقة أكبر في ابتسامتي.&quot;" data-en="&quot;Excellent dental implant experience. Dr. Karim and his team are highly professional, and the results exceeded my expectations. I now feel more confident in my smile.&quot;">"تجربة ممتازة في زراعة الأسنان. د. كريم وفريقه محترفون للغاية، والنتائج فاقت توقعاتي. أشعر الآن بثقة أكبر في ابتسامتي."</p>
              <div className="client-info">
                <img src="/user1.png" alt="صورة العميل أحمد" />
                <div>
                  <h4 data-ar="أحمد مصطفى" data-en="Ahmed Mostafa">أحمد مصطفى</h4>
                  <span data-ar="مريض زراعة" data-en="Implant Patient">مريض زراعة</span>
                </div>
              </div>
            </div>
            <div className="testimonial-card" data-aos="fade-up" data-aos-delay="200">
              <p data-ar="&quot;أفضل عيادة أسنان زرتها. الاهتمام بالتفاصيل والراحة أثناء الجلسة لا مثيل له. أوصي بهم بشدة لمن يبحث عن تبييض ليزر.&quot;" data-en="&quot;The best dental clinic I've ever visited. The attention to detail and comfort during the session is unparalleled. I highly recommend them for laser whitening.&quot;">"أفضل عيادة أسنان زرتها. الاهتمام بالتفاصيل والراحة أثناء الجلسة لا مثيل له. أوصي بهم بشدة لمن يبحث عن تبييض ليزر."</p>
              <div className="client-info">
                <img src="/user3.png" alt="صورة العميل سارة" />
                <div>
                  <h4 data-ar="سارة حسن" data-en="Sara Hassan">سارة حسن</h4>
                  <span data-ar="مريضة تجميل" data-en="Cosmetic Patient">مريضة تجميل</span>
                </div>
              </div>
            </div>
            <div className="testimonial-card" data-aos="fade-up" data-aos-delay="300">
              <p data-ar="&quot;لأول مرة لا أشعر بالخوف عند زيارة طبيب الأسنان! تعامل احترافي ولطيف، وعلاج حشو العصب تم بدون أي ألم يذكر. شكراً جزيلاً.&quot;" data-en="&quot;For the first time, I didn't feel scared visiting the dentist! Professional and kind treatment, and the root canal was performed with no pain whatsoever. Thank you very much.&quot;">"لأول مرة لا أشعر بالخوف عند زيارة طبيب الأسنان! تعامل احترافي ولطيف، وعلاج حشو العصب تم بدون أي ألم يذكر. شكراً جزيلاً."</p>
              <div className="client-info">
                <img src="/user2.webp" alt="صورة العميل محمد" />
                <div>
                  <h4 data-ar="محمد علي" data-en="Mohamed Ali">محمد علي</h4>
                  <span data-ar="مريض حشو" data-en="Filling Patient">مريض حشو</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact-section">
        <div className="container">
          <h2 className="section-title" data-aos="fade-up" data-ar="تواصل معنا واحجز موعدك" data-en="Contact Us and Book Your Appointment"><i className="fa-solid fa-calendar-check"></i> تواصل معنا واحجز موعدك</h2>
          <div className="contact-content">
            <div className="contact-info" data-aos="fade-right">
              <h3 data-ar="معلومات العيادة" data-en="Clinic Information">معلومات العيادة</h3>
              <p data-ar="مستعدون لاستقبال استفساراتكم وحجوزاتكم على مدار الأسبوع." data-en="We are ready to receive your inquiries and bookings throughout the week.">مستعدون لاستقبال استفساراتكم وحجوزاتكم على مدار الأسبوع.</p>
              <ul>
                <li data-ar="العنوان: شارع التحرير، برج الأطباء، الدور الخامس، القاهرة، مصر." data-en="Address: Tahrir Street, Doctors Tower, 5th Floor, Cairo, Egypt."><i className="fa-solid fa-location-dot"></i> العنوان: شارع التحرير، برج الأطباء، الدور الخامس، القاهرة، مصر.</li>
                <li data-ar="الهاتف: 01xxxxxxxxxx" data-en="Phone: 01xxxxxxxxxx"><i className="fa-solid fa-phone"></i> الهاتف: 01xxxxxxxxxx</li>
                <li data-ar="البريد الإلكتروني: info@drkarem.com" data-en="Email: info@drkarem.com"><i className="fa-solid fa-envelope"></i> البريد الإلكتروني: info@drkarem.com</li>
                <li data-ar="مواعيد العمل: 10:00 ص - 08:00 م (يومياً عدا الجمعة)" data-en="Working Hours: 10:00 AM - 08:00 PM (Daily except Friday)"><i className="fa-solid fa-clock"></i> مواعيد العمل: 10:00 ص - 08:00 م (يومياً عدا الجمعة)</li>
              </ul>
              <div className="social-links">
                <a href="#" target="_blank"><i className="fa-brands fa-whatsapp"></i></a>
                <a href="#" target="_blank"><i className="fa-brands fa-facebook-f"></i></a>
                <a href="#" target="_blank"><i className="fa-brands fa-instagram"></i></a>
              </div>
            </div>
            <div className="contact-map" data-aos="fade-left">
              <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3453.645719818821!2d31.23350178493122!3d30.04753962534062!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14583fa3e1f1a4e5%3A0xa97195d8d02c813!2z2KfZhNmD2YTZhdinINiz2YjZitmF!5e0!3m2!1sen!2seg!4v1625055088214!5m2!1sen!2seg" allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
