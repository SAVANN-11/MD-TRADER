// ============================================
// MD TRADER - Global JavaScript
// PDF Generation + WhatsApp + Animations
// Contact: 8401140756
// ============================================

const WHATSAPP_NUMBER = '918401140756';

// ============ HEADER SCROLL ============
const header = document.getElementById('header');
if (header) {
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
  });
}

// ============ HAMBURGER ============
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
if (hamburger) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
  });
  document.querySelectorAll('.nav-link').forEach(l =>
    l.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
    })
  );
}

// ============ REVEAL ON SCROLL ============
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ============ FAQ TOGGLE ============
function toggleFaq(el) {
  const item   = el.closest('.faq-item');
  const isOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
  if (!isOpen) item.classList.add('open');
}

// ============ SMOOTH SCROLL ============
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    if (id === '#') return;
    const el = document.querySelector(id);
    if (el) { e.preventDefault(); window.scrollTo({ top: el.offsetTop - 80, behavior: 'smooth' }); }
  });
});

// ============ ACTIVE NAV ============
const page = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-link').forEach(l => {
  l.classList.toggle('active', l.getAttribute('href') === page || (page === '' && l.getAttribute('href') === 'index.html'));
});

// ============ MODAL ============
function closeModal() {
  const m = document.getElementById('successModal');
  if (m) m.classList.remove('show');
}

// ============ PDF + WHATSAPP ============
async function generateAndSend() {
  const get = id => document.getElementById(id)?.value.trim() || '';
  const name     = get('f_name');
  const company  = get('f_company');
  const mobile   = get('f_mobile');
  const email    = get('f_email')    || 'Not provided';
  const gst      = get('f_gst')      || 'Not provided';
  const product  = get('f_product');
  const quantity = get('f_quantity');
  const size     = get('f_size')     || 'Not specified';
  const location = get('f_location');
  const urgency  = get('f_urgency')  || 'Normal';
  const details  = get('f_details')  || 'None';

  if (!name || !company || !mobile || !product || !quantity || !location) {
    alert('Please fill all required fields marked with *'); return;
  }

  const inquiryId = 'MDT-' + Date.now().toString().slice(-6);
  const now       = new Date();
  const dateStr   = now.toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric' });
  const timeStr   = now.toLocaleTimeString('en-IN', { hour:'2-digit', minute:'2-digit' });

  // ---- PDF ----
  try {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ orientation:'portrait', unit:'mm', format:'a4' });
    const pw = 210, ph = 297;

    // Header bg
    doc.setFillColor(10, 37, 64);
    doc.rect(0, 0, pw, 45, 'F');

    // Logo box
    doc.setFillColor(13, 110, 253);
    doc.roundedRect(14, 10, 26, 26, 3, 3, 'F');
    doc.setTextColor(255,255,255);
    doc.setFontSize(13); doc.setFont('helvetica','bold');
    doc.text('MDT', 27, 27, {align:'center'});

    // Company info
    doc.setFontSize(16); doc.setFont('helvetica','bold');
    doc.setTextColor(255,255,255);
    doc.text('MD TRADER Packaging Solutions', 46, 20);
    doc.setFontSize(8); doc.setFont('helvetica','normal');
    doc.setTextColor(180,200,230);
    doc.text('Industrial Packaging Supplier | Ahmedabad, Gujarat, India', 46, 27);
    doc.text('Phone: +91 8401140756  |  info@mdtraderpackaging.com', 46, 33);

    // Title bar
    doc.setFillColor(13, 110, 253);
    doc.rect(0, 45, pw, 14, 'F');
    doc.setFontSize(11); doc.setFont('helvetica','bold');
    doc.setTextColor(255,255,255);
    doc.text('B2B REQUIREMENT SHEET', pw/2, 54, {align:'center'});

    // Info row
    doc.setFillColor(245,247,250);
    doc.rect(0, 59, pw, 16, 'F');
    doc.setFontSize(8.5); doc.setFont('helvetica','bold');
    doc.setTextColor(10,37,64);
    doc.text('Inquiry ID: ' + inquiryId, 14, 66);
    doc.text('Date: ' + dateStr, 14, 72);
    doc.text('Time: ' + timeStr, pw/2, 66);
    doc.text('Status: Pending Review', pw/2, 72);

    // Border
    doc.setDrawColor(220,225,235);
    doc.setLineWidth(0.3);
    doc.rect(14, 80, pw-28, 200, 'S');

    let y = 82;

    const sectionHeader = (title, yy) => {
      doc.setFillColor(13,110,253);
      doc.rect(14, yy, pw-28, 8, 'F');
      doc.setFontSize(9); doc.setFont('helvetica','bold');
      doc.setTextColor(255,255,255);
      doc.text(title, 18, yy+5.5);
      return yy + 12;
    };

    const row = (label, value, yy, alt=false) => {
      if(alt){ doc.setFillColor(245,247,250); doc.rect(14, yy-2, pw-28, 10, 'F'); }
      doc.setFontSize(8.5); doc.setFont('helvetica','bold');
      doc.setTextColor(10,37,64); doc.text(label, 18, yy+4);
      doc.setFont('helvetica','normal'); doc.setTextColor(60,60,60);
      doc.text(String(value), 75, yy+4);
      return yy + 10;
    };

    y = sectionHeader('CUSTOMER INFORMATION', y);
    y = row('Full Name:', name, y);
    y = row('Company Name:', company, y, true);
    y = row('Mobile Number:', mobile, y);
    y = row('Email Address:', email, y, true);
    y = row('GST Number:', gst, y);

    y += 4;
    y = sectionHeader('PRODUCT REQUIREMENT', y);
    y = row('Product Type:', product, y);
    y = row('Quantity Required:', quantity, y, true);
    y = row('Size / Dimensions:', size, y);
    y = row('Delivery Location:', location, y, true);
    y = row('Urgency Level:', urgency, y);

    y += 4;
    y = sectionHeader('SPECIAL REQUIREMENTS / NOTES', y);
    doc.setFontSize(8.5); doc.setFont('helvetica','normal');
    doc.setTextColor(60,60,60);
    const lines = doc.splitTextToSize(details, pw-40);
    doc.text(lines, 18, y+4);

    // Footer
    doc.setFillColor(10,37,64);
    doc.rect(0, ph-28, pw, 28, 'F');
    doc.setFontSize(7.5); doc.setFont('helvetica','normal');
    doc.setTextColor(160,185,215);
    doc.text('This document was generated by MD TRADER Packaging Solutions.', pw/2, ph-20, {align:'center'});
    doc.text('Contact: +91 8401140756 | Ahmedabad, Gujarat, India', pw/2, ph-14, {align:'center'});
    doc.setTextColor(13,110,253);
    doc.text('Inquiry ID: ' + inquiryId, pw/2, ph-8, {align:'center'});

    doc.save('MD-TRADER-Inquiry-' + inquiryId + '.pdf');
  } catch(err) { console.warn('PDF error:', err); }

  // ---- WHATSAPP ----
  const msg =
`Hello MD TRADER,

I have submitted a B2B packaging inquiry.

*Inquiry ID:* ${inquiryId}
*Date & Time:* ${dateStr} ${timeStr}

👤 *CUSTOMER DETAILS*
• Name: ${name}
• Company: ${company}
• Mobile: ${mobile}
• Email: ${email}
• GST No: ${gst}

📦 *PRODUCT REQUIREMENT*
• Product: ${product}
• Quantity: ${quantity}
• Size/Dimensions: ${size}
• Delivery Location: ${location}
• Urgency: ${urgency}

📝 *Special Requirements:*
${details}

Please share pricing and availability.
Thank you!`;

  setTimeout(() => {
    window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(msg), '_blank');
    const modal = document.getElementById('successModal');
    if (modal) modal.classList.add('show');
  }, 800);
}

// ============ BACK TO TOP ============
const backBtn = document.createElement('button');
backBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
backBtn.setAttribute('aria-label', 'Back to top');
backBtn.style.cssText = 'position:fixed;bottom:90px;right:28px;z-index:998;width:42px;height:42px;border-radius:50%;background:#0D6EFD;border:none;color:white;font-size:0.9rem;cursor:pointer;opacity:0;transition:all 0.3s;pointer-events:none;box-shadow:0 4px 16px rgba(13,110,253,0.3);display:flex;align-items:center;justify-content:center;';
document.body.appendChild(backBtn);
window.addEventListener('scroll', () => {
  const show = window.scrollY > 500;
  backBtn.style.opacity = show ? '1' : '0';
  backBtn.style.pointerEvents = show ? 'auto' : 'none';
});
backBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

console.log('MD TRADER Website ✓ | +91 8401140756');
