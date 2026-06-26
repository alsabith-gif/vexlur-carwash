import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore, collection, doc, getDoc, setDoc, addDoc, getDocs } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCaTnIt5iXJ2UAJ4wenkd08QpFuJZUBBAI",
  authDomain: "vexlur-admin.firebaseapp.com",
  projectId: "vexlur-admin",
  storageBucket: "vexlur-admin.firebasestorage.app",
  messagingSenderId: "248893225520",
  appId: "1:248893225520:web:5b9eb8714215ae8909cbf5"
};
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
document.addEventListener('DOMContentLoaded', async () => {

  // --- NAVIGATION MOBILE TOGGLE ---
  const mobileNavToggle = document.getElementById('mobileNavToggle');
  const navLinks = document.getElementById('navLinks');
  
  if (mobileNavToggle && navLinks) {
    mobileNavToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
    
    // Close nav links when clicking on a link
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
      });
    });
  }

  // --- NAVBAR SCROLL EFFECT ---
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // --- TOAST NOTIFICATIONS ---
  const toastContainer = document.getElementById('toastContainer');
  function showToast(message, isSuccess = true) {
    if (!toastContainer) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.style.borderColor = isSuccess ? 'var(--accent)' : '#ff4a4a';
    toast.innerHTML = `<span>${isSuccess ? '🏆' : '⚠️'}</span> ${message}`;
    toastContainer.appendChild(toast);
    
    // Remove toast after animation
    setTimeout(() => {
      toast.remove();
    }, 4000);
  }

  // --- INTERSECTION OBSERVER FOR REVEAL ANIMATIONS & STATS ---
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        
        // If this target has a stats counter, trigger it
        const statsNum = entry.target.querySelectorAll('.stat-num');
        if (statsNum.length > 0) {
          statsNum.forEach(counter => {
            const targetVal = parseInt(counter.getAttribute('data-val'));
            let current = 0;
            const duration = 1500; // ms
            const stepTime = Math.max(Math.floor(duration / targetVal), 15);
            
            const timer = setInterval(() => {
              if (targetVal === 49) { // Special formatting for google rating (4.9)
                current += 1;
                counter.innerText = (current / 10).toFixed(1);
                if (current >= targetVal) {
                  counter.innerHTML = '4.9 <span>★</span>';
                  clearInterval(timer);
                }
              } else {
                const increment = Math.ceil(targetVal / 100);
                current += increment;
                if (current >= targetVal) {
                  counter.innerText = targetVal.toLocaleString() + (targetVal === 100 ? '%' : '+');
                  clearInterval(timer);
                } else {
                  counter.innerText = current.toLocaleString() + '+';
                }
              }
            }, stepTime);
          });
        }
      }
    });
  }, { threshold: 0.15 });

  reveals.forEach(r => observer.observe(r));

  // --- BEFORE/AFTER SLIDER INTERACTION ---
  const sliderContainer = document.getElementById('sliderContainer');
  const cleanImage = document.getElementById('cleanImage');
  const sliderHandle = document.getElementById('sliderHandle');
  
  if (sliderContainer && cleanImage && sliderHandle) {
    let isDragging = false;

    const setSliderPosition = (x) => {
      const rect = sliderContainer.getBoundingClientRect();
      let pos = ((x - rect.left) / rect.width) * 100;
      if (pos < 0) pos = 0;
      if (pos > 100) pos = 100;
      cleanImage.style.clipPath = `polygon(0 0, ${pos}% 0, ${pos}% 100%, 0 100%)`;
      sliderHandle.style.left = `${pos}%`;
    };

    const handleStart = (e) => { 
  e.preventDefault();
  isDragging = true; 
};
    const handleEnd = () => { isDragging = false; };
    
    const handleMove = (e) => {
      if (!isDragging) return;
      const x = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
      setSliderPosition(x);
    };

    sliderHandle.addEventListener('mousedown', handleStart);
    sliderContainer.addEventListener('touchstart', handleStart, { passive: false });

    window.addEventListener('mouseup', handleEnd);
    window.addEventListener('touchend', handleEnd);

    window.addEventListener('mousemove', handleMove);
    window.addEventListener('touchmove', handleMove, { passive: true });
  }

  // --- VEHICLE SELECTOR & SERVICES PRICING DYNAMICS ---
  // Vehicle selector and dynamic scaling are removed as per simplified flat pricing.

  // --- BOOKING ENGINE MULTI-STEP LOGIC & CALCULATOR ---
  let bookingState = {
    packageValue: 'express',
    packageBasePrice: 399,
    packageLabel: 'Basic Exterior Wash',
    addons: [], // array of { value, label, price }
    date: '',
    time: '',
    address: '',
    name: '',
    email: '',
    phone: '',
    grandTotal: 0
  };

  // Step Switcher Elements
  let currentStep = 1;
  const totalSteps = 2;
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const bookNowBtn = document.getElementById('bookNowBtn');
  const summaryItems = document.getElementById('summaryItems');
  const summaryTotal = document.getElementById('summaryTotal');
  const liveInvoiceDate = document.getElementById('liveInvoiceDate');

  const generateTicketId = () => {
  if (liveInvoiceDate) liveInvoiceDate.innerText = 'VEX-#####';
};

generateTicketId();

  const updateBookingWizard = () => {
    // Hide all steps, show current step
    document.querySelectorAll('.form-step').forEach(step => step.classList.remove('active'));
    document.getElementById(`step${currentStep}`).classList.add('active');

    // Update step indicator circles
    document.querySelectorAll('.step-indicator').forEach(ind => {
      const stepNum = parseInt(ind.getAttribute('data-step'));
      ind.classList.remove('active', 'completed');
      if (stepNum === currentStep) {
        ind.classList.add('active');
      } else if (stepNum < currentStep) {
        ind.classList.add('completed');
      }
    });

    // Control visibility of buttons
    if (prevBtn) prevBtn.style.visibility = currentStep === 1 ? 'hidden' : 'visible';
    
    if (nextBtn && bookNowBtn) {
      if (currentStep === totalSteps) {
        nextBtn.style.display = 'none';
        bookNowBtn.style.display = 'block';
      } else {
        nextBtn.style.display = 'block';
        bookNowBtn.style.display = 'none';
      }
    }
  };

  const calculateTotal = () => {
    const baseVal = bookingState.packageBasePrice;
    
    let addonsCost = 0;
    bookingState.addons.forEach(ad => {
      addonsCost += ad.price;
    });

    bookingState.grandTotal = baseVal + addonsCost;
    if (summaryTotal) summaryTotal.innerText = `₹${bookingState.grandTotal.toLocaleString('en-IN')}`;

    // Render receipt rows
    if (summaryItems) {
      let html = `
        <div class="summary-ticket-row" style="border-bottom: 1px solid rgba(78, 184, 224, 0.08); padding-bottom: 0.8rem;">
          <span class="item-label">Selected Package:</span>
          <span class="item-val">${bookingState.packageLabel}</span>
        </div>
        <div class="summary-ticket-row">
          <span class="item-label">Package Cost:</span>
          <span class="item-val">₹${baseVal.toLocaleString('en-IN')}</span>
        </div>
      `;

      if (bookingState.addons.length > 0) {
        html += `<div style="font-size: 0.8rem; font-weight: 700; color: var(--accent); margin: 0.5rem 0 0.2rem 0; text-transform: uppercase;">Selected Add-ons</div>`;
        bookingState.addons.forEach(ad => {
          html += `
            <div class="summary-ticket-row" style="font-size: 0.85rem;">
              <span class="item-label">+ ${ad.label}</span>
              <span class="item-val">+₹${ad.price.toLocaleString('en-IN')}</span>
            </div>
          `;
        });
      }

      if (bookingState.date || bookingState.time || bookingState.address) {
        html += `
          <div style="font-size: 0.8rem; font-weight: 700; color: var(--accent); margin: 0.8rem 0 0.2rem 0; text-transform: uppercase; border-top: 1px dashed var(--border); padding-top: 0.6rem;">Schedule & Destination</div>
        `;
        if (bookingState.date) {
          html += `
            <div class="summary-ticket-row" style="font-size: 0.85rem;">
              <span class="item-label">Appointment Date:</span>
              <span class="item-val">${bookingState.date}</span>
            </div>
          `;
        }
        if (bookingState.time) {
          html += `
            <div class="summary-ticket-row" style="font-size: 0.85rem;">
              <span class="item-label">Time Window:</span>
              <span class="item-val" style="font-size: 0.75rem;">${bookingState.time}</span>
            </div>
          `;
        }
        if (bookingState.address) {
          html += `
            <div class="summary-ticket-row" style="font-size: 0.85rem;">
              <span class="item-label">Detailing Address:</span>
              <span class="item-val" style="font-size: 0.75rem; text-overflow: ellipsis; white-space: nowrap; overflow: hidden;">${bookingState.address}</span>
            </div>
          `;
        }
      }

      summaryItems.innerHTML = html;
    }
  };

  // Step 1 Package Click Bindings
  const packageCards = document.querySelectorAll('#bookingPackage .choice-card');
  packageCards.forEach(card => {
    card.addEventListener('click', () => {
      packageCards.forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      bookingState.packageValue = card.getAttribute('data-value');
      bookingState.packageBasePrice = parseInt(card.getAttribute('data-baseprice'));
      bookingState.packageLabel = card.querySelector('.choice-title').innerText;
      calculateTotal();
    });
  });

   // Step 3 Realtime Inputs synchronization
  const inputDate = document.getElementById('bookingDate');
  const selectTime = document.getElementById('bookingTime');
  const inputAddress = document.getElementById('bookingAddress');

  if (inputDate) inputDate.addEventListener('input', (e) => { bookingState.date = e.target.value; calculateTotal(); });
  if (selectTime) selectTime.addEventListener('change', (e) => { bookingState.time = e.target.value; calculateTotal(); });
  if (inputAddress) inputAddress.addEventListener('input', (e) => { bookingState.address = e.target.value; calculateTotal(); });

  // Wizard Nav controls
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (currentStep === totalSteps) {
        return;
      }
      currentStep++;
      updateBookingWizard();
      calculateTotal();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      if (currentStep === 1) return;
      currentStep--;
      updateBookingWizard();
      calculateTotal();
    });
  }

  if (bookNowBtn) {
    bookNowBtn.addEventListener('click', async () => {
      // Validate form fields for Step 3
      const name = document.getElementById('bookingName').value;
      const email = document.getElementById('bookingEmail').value;
      const phone = document.getElementById('bookingPhone').value;
      const address = inputAddress.value;
      const date = inputDate.value;
      const time = selectTime.value;

      if (!name || !email || !phone || !address || !date || !time) {
        showToast('Please fill out all contact and scheduling details', false);
        return;
      }

      // Format WhatsApp Message
      const counterRef = doc(db, 'settings', 'orderCounter');
const counterSnap = await getDoc(counterRef);
const nextNum = counterSnap.exists() ? (counterSnap.data().count + 1) : 1;
await setDoc(counterRef, { count: nextNum });
const ticketId = 'VEX-' + String(nextNum).padStart(5, '0');
if (liveInvoiceDate) liveInvoiceDate.innerText = ticketId;
      const waMessage = `Hello Vexlur! I'd like to book a mobile car wash.

*Booking Detailing Ticket:*
- Ticket ID: ${ticketId}
- Name: ${name}
- Phone: ${phone}
- Email: ${email}
- Detailing Address: ${address}
- Appointment Date: ${date}
- Time Window: ${time}
- Package Name: ${bookingState.packageLabel}
- Grand Total: ₹${bookingState.grandTotal.toLocaleString('en-IN')}

Please confirm my appointment. Thank you!`;

      // Redirect to WhatsApp
      const waUrl = `https://wa.me/917736808821?text=${encodeURIComponent(waMessage)}`;
      window.open(waUrl, '_blank');
      await addDoc(collection(db, 'clients'), {
  name: name,
  phone: phone,
  car: bookingState.packageLabel,
  pkg: bookingState.packageLabel,
  amount: bookingState.grandTotal,
  date: new Date().toISOString().split('T')[0],
  status: 'pending',
  ticketId: ticketId
});

      showToast(`Appointment request sent to WhatsApp! Ticket: ${ticketId}`, true);
      
      // Reset form
      document.getElementById('bookingForm').reset();
      bookingState = {
        packageValue: 'express',
        packageBasePrice: 399,
        packageLabel: 'Basic Exterior Wash',
        addons: [],
        date: '',
        time: '',
        address: '',
        name: '',
        email: '',
        phone: '',
        grandTotal: 0
      };
      
      // Clear choice indicators
      packageCards.forEach(c => c.classList.remove('selected'));
      packageCards[0].classList.add('selected');

      currentStep = 1;
      updateBookingWizard();
      calculateTotal();
    });
  }

  // Run initial calculator render
  calculateTotal();

  // --- MEMBERSHIP TOGGLE & FLIP PRICES ---
  const planToggle = document.getElementById('planToggle');
  const labelMonthly = document.getElementById('labelMonthly');
  const labelAnnual = document.getElementById('labelAnnual');
  const priceExecutive = document.getElementById('priceExecutive');
  const priceVIP = document.getElementById('priceVIP');
  const priceElite = document.getElementById('priceElite');
  const periodExecutive = document.getElementById('periodExecutive');
  const periodVIP = document.getElementById('periodVIP');
  const periodElite = document.getElementById('periodElite');

  const monthlyPrices = { exec: 999, vip: 2099, elite: 3999 };
  const annualPrices = { exec: 799, vip: 1679, elite: 3199 }; // approx 20% discount

  if (planToggle) {
    planToggle.addEventListener('change', () => {
      const isAnnual = planToggle.checked;
      
      if (isAnnual) {
        labelMonthly.classList.remove('active');
        labelAnnual.classList.add('active');
        // Update Prices
        if (priceExecutive) priceExecutive.innerText = annualPrices.exec.toLocaleString('en-IN');
        if (priceVIP) priceVIP.innerText = annualPrices.vip.toLocaleString('en-IN');
        if (priceElite) priceElite.innerText = annualPrices.elite.toLocaleString('en-IN');
        // Update Periods
        if (periodExecutive) periodExecutive.innerText = '/ month (billed annually)';
        if (periodVIP) periodVIP.innerText = '/ month (billed annually)';
        if (periodElite) periodElite.innerText = '/ month (billed annually)';
      } else {
        labelMonthly.classList.add('active');
        labelAnnual.classList.remove('active');
        // Update Prices
        if (priceExecutive) priceExecutive.innerText = monthlyPrices.exec.toLocaleString('en-IN');
        if (priceVIP) priceVIP.innerText = monthlyPrices.vip.toLocaleString('en-IN');
        if (priceElite) priceElite.innerText = monthlyPrices.elite.toLocaleString('en-IN');
        // Update Periods
        if (periodExecutive) periodExecutive.innerText = '/ month';
        if (periodVIP) periodVIP.innerText = '/ month';
        if (periodElite) periodElite.innerText = '/ month';
      }
    });
  }

  // --- TESTIMONIALS SLIDER & NEW REVIEWS SUBMISSION ---
  const reviewsTrack = document.getElementById('reviewsTrack');
  const dotsContainer = document.getElementById('carouselDots');
  const nextReviewBtn = document.getElementById('carouselNextBtn');
  const prevReviewBtn = document.getElementById('carouselPrevBtn');
  let currentReviewIdx = 0;
  let testimonialCards = [];

 const loadReviews = async () => {
    if (!reviewsTrack) return;

    let dynamicCards = reviewsTrack.querySelectorAll('.dynamic-review');
    dynamicCards.forEach(c => c.remove());

    const snap = await getDocs(collection(db, 'reviews'));
    snap.forEach(d => {
      const rev = d.data();
      const starsStr = '★'.repeat(rev.stars) + '☆'.repeat(5 - rev.stars);
      const card = document.createElement('div');
      card.className = 'review-card glass-panel dynamic-review';
      card.innerHTML = `
        <div class="stars">${starsStr}</div>
        <p class="review-text">"${rev.body}"</p>
        <div class="reviewer">
          <div class="reviewer-avatar">${rev.avatar}</div>
          <div>
            <div class="reviewer-name">${rev.name}</div>
            <div class="reviewer-sub">${rev.car}</div>
          </div>
        </div>`;
      reviewsTrack.appendChild(card);
    });

testimonialCards = reviewsTrack.querySelectorAll('.review-card');
    setupDots();
    updateSlider();
  };

  const setupDots = () => {
    if (!dotsContainer) return;
    dotsContainer.innerHTML = '';
    
    // Number of slides depends on screen size (1, 2, or 3 per slide window)
    const cardsPerWindow = getCardsPerWindow();
    const dotsCount = Math.max(1, testimonialCards.length - cardsPerWindow + 1);

    for (let i = 0; i < dotsCount; i++) {
      const dot = document.createElement('span');
      dot.className = `dot ${i === currentReviewIdx ? 'active' : ''}`;
      dot.addEventListener('click', () => {
        currentReviewIdx = i;
        updateSlider();
      });
      dotsContainer.appendChild(dot);
    }
  };

  const getCardsPerWindow = () => {
    if (window.innerWidth <= 600) return 1;
    if (window.innerWidth <= 900) return 2;
    return 3;
  };

  const updateSlider = () => {
    if (!reviewsTrack || testimonialCards.length === 0) return;
    
    const cardsPerWindow = getCardsPerWindow();
    const maxIdx = Math.max(0, testimonialCards.length - cardsPerWindow);

    if (currentReviewIdx > maxIdx) currentReviewIdx = maxIdx;
    if (currentReviewIdx < 0) currentReviewIdx = 0;

    // Calculate width offset
    const cardWidth = testimonialCards[0].getBoundingClientRect().width;
    const gap = parseFloat(window.getComputedStyle(testimonialCards[0]).marginRight) || 0;
    
    const translateX = -(currentReviewIdx * (cardWidth + gap));
    reviewsTrack.style.transform = `translateX(${translateX}px)`;

    // Update Controls & Dots
    if (prevReviewBtn) prevReviewBtn.disabled = currentReviewIdx === 0;
    if (nextReviewBtn) nextReviewBtn.disabled = currentReviewIdx >= maxIdx;

    const dots = dotsContainer.querySelectorAll('.dot');
    dots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === currentReviewIdx);
    });
  };

  if (nextReviewBtn) nextReviewBtn.addEventListener('click', () => { currentReviewIdx++; updateSlider(); });
  if (prevReviewBtn) prevReviewBtn.addEventListener('click', () => { currentReviewIdx--; updateSlider(); });

  window.addEventListener('resize', () => {
    setupDots();
    updateSlider();
  });

  // Modal Review Form Toggle
  const writeReviewBtn = document.getElementById('writeReviewBtn');
  const reviewModal = document.getElementById('reviewModal');
  const modalClose = document.getElementById('modalClose');
  const reviewForm = document.getElementById('reviewForm');

  if (writeReviewBtn && reviewModal && modalClose) {
    writeReviewBtn.addEventListener('click', () => reviewModal.classList.add('active'));
    modalClose.addEventListener('click', () => reviewModal.classList.remove('active'));
    reviewModal.addEventListener('click', (e) => {
      if (e.target === reviewModal) reviewModal.classList.remove('active');
    });
  }

  if (reviewForm) {
    reviewForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('reviewName').value;
      const car = document.getElementById('reviewCar').value;
      const stars = parseInt(document.getElementById('reviewStars').value);
      const body = document.getElementById('reviewBody').value;
      
      const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);

     await addDoc(collection(db, 'reviews'), { name, car, stars, body, avatar: initials, createdAt: new Date().toISOString() });

      showToast('Thank you! Your review has been submitted.', true);
      
      // Close & reset
      reviewForm.reset();
      reviewModal.classList.remove('active');
      
     await loadReviews();
    });
  }

  await loadReviews();

// --- CONTACT FORM WHATSAPP ---
const contactForm = document.getElementById('contactForm');

if (contactForm) {

  contactForm.addEventListener('submit', (e) => {

    e.preventDefault();

    const name = document.getElementById('contactName').value;
    const email = document.getElementById('contactEmail').value;
    const msg = document.getElementById('contactMessage').value;

    if (!name || !email || !msg) {
      showToast('Please complete all message fields', false);
      return;
    }

    const whatsappMessage =
`🚗 New Contact Form Message

Name: ${name}
Email: ${email}

Message:
${msg}`;

    const whatsappURL =
`https://wa.me/917736808821?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(whatsappURL, '_blank');

    showToast('Opening WhatsApp...', true);

    contactForm.reset();
  });

}

  // --- FAQ CHATBOT WIDGET ---
  const chatBubble = document.getElementById('chatBubble');
  const chatWindow = document.getElementById('chatWindow');
  const chatClose = document.getElementById('chatClose');
  const chatBody = document.getElementById('chatBody');
  const chatTyping = document.getElementById('chatTyping');

  const faqResponses = {
    areas: "We currently serve Kozhikode, Wayanad, and surrounding regions in Kerala. We bring detailing directly to your home, office, or any convenient location!",
    power: "Yes! Our Vexlur mobile detailing units are fully self-sufficient. We carry our own water supply and ultra-quiet generators, so we do not need to hook up to your utilities.",
    time: "Basic Exterior Wash takes about 45 minutes to 1 hour. Full Interior & Exterior takes 1.5 - 2.5 hours. Premium Detail Package takes 3 - 5 hours depending on your vehicle's condition.",
    cancel: "We offer free cancellation or rescheduling up to 24 hours before your appointment. Please contact us via phone or WhatsApp to adjust your booking."
  };

  const faqLabels = {
    areas: "What areas do you serve?",
    power: "Do you bring your own water/power?",
    time: "How long does a car wash take?",
    cancel: "What is your cancellation policy?"
  };

  if (chatBubble && chatWindow && chatClose) {
    chatBubble.addEventListener('click', () => {
      chatWindow.classList.toggle('active');
    });
    chatClose.addEventListener('click', () => {
      chatWindow.classList.remove('active');
    });
  }

  const addChatMsg = (text, isBot = true) => {
    if (!chatBody) return;
    const msg = document.createElement('div');
    msg.className = `chat-msg ${isBot ? 'bot' : 'user'}`;
    msg.innerText = text;
    chatBody.appendChild(msg);
    chatBody.scrollTop = chatBody.scrollHeight;
  };

  const faqButtons = document.querySelectorAll('.faq-btn');
  faqButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const faqKey = btn.getAttribute('data-faq');
      const question = faqLabels[faqKey];
      const answer = faqResponses[faqKey];

      // Add user message
      addChatMsg(question, false);

      // Trigger bot typing state
      if (chatTyping) {
        chatTyping.style.display = 'flex';
        chatBody.scrollTop = chatBody.scrollHeight;
      }

      setTimeout(() => {
        if (chatTyping) chatTyping.style.display = 'none';
        addChatMsg(answer, true);
      }, 1200);
    });
  });

});
