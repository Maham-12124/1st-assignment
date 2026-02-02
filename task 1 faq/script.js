// const menuToggle = document.querySelector('.menu-toggle');
// const navLinks = document.querySelector('.nav-links');

// menuToggle.addEventListener('click', () => {
//     navLinks.classList.toggle('active');
//     alert("submitted")
// });
//  document.querySelectorAll(".icon").forEach(icon => {
//         icon.addEventListener("click", () => {
//           console.log(icon.classList[1] + " icon clicked");
//         });
//       });
// // Currently no JS logic required
// // This page is static FAQ list like your image

// // No JS required for this static CTA section
// // No JS needed for UI
// // Add validation or backend integration later if required
// // No JS needed for UI
// 1. Mobile Menu Toggle
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

// 2. FAQ Accordion Functionality 
// Poore list item (li) par click karne se answer open hoga
document.querySelectorAll(".faq-card li").forEach(item => {
    item.style.cursor = "pointer"; // Cursor pointer for better UX
    item.addEventListener("click", () => {
        // Doosre saare open FAQs ko band karne ke liye
        document.querySelectorAll(".faq-card li").forEach(li => {
            if (li !== item) li.classList.remove("active");
        });
        // Current wale ko toggle karne ke liye
        item.classList.toggle("active");
    });
});

// 3. Contact Form Submission
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Page refresh hone se rokne ke liye
        
        const name = contactForm.querySelector('input[type="text"]').value;
        const email = contactForm.querySelector('input[type="email"]').value;

        if (name && email) {
            alert(`Thank you, ${name}! Your message has been sent successfully. We will contact you at ${email} soon.`);
            contactForm.reset(); // Form clear karne ke liye
        } else {
            alert("Please fill in your Name and Email.");
        }
    });
}

// 4. Newsletter Subscription
const newsletterBtn = document.querySelector('.newsletter-box button');
const newsletterInput = document.querySelector('.newsletter-box input');

if (newsletterBtn) {
    newsletterBtn.addEventListener('click', () => {
        const email = newsletterInput.value;
        if (email.includes('@')) {
            alert("Success! You've subscribed to the Datics Connection newsletter.");
            newsletterInput.value = '';
        } else {
            alert("Please enter a valid email address.");
        }
    });
}

// 5. Button Alerts (CTA Buttons)
document.querySelectorAll('.btn, .cta-btn').forEach(button => {
    button.addEventListener('click', (e) => {
        if (button.getAttribute('href') === "#") {
            e.preventDefault();
            alert("Redirecting you to our booking/contact system...");
        }
    });
});

console.log("JS Functionality Loaded: Forms, Newsletter, and FAQs are now active.");