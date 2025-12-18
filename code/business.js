//
// Ensure the script runs only after the entire document is loaded
document.addEventListener('DOMContentLoaded', function () {
    // --- Select DOM elements using snake_case IDs/Classes ---
    // Use type assertions (as HTMLAnchorElement, etc.) to ensure TS knows the element type
    var nav_links = document.querySelectorAll('.main_nav a');
    var burger_menu = document.querySelector('.burger_menu');
    var mobile_menu = document.querySelector('.nav_links');
    var contact_form = document.getElementById('contact_form');
    // 1. Smooth Scrolling for Navigation
    nav_links.forEach(function (link) {
        link.addEventListener('click', function (e) {
            // Check if the link is an internal anchor link (starts with #)
            if (this.hash !== "" && this.hash.startsWith('#')) {
                e.preventDefault();
                var hash = this.hash;
                // Close mobile menu if open
                if (mobile_menu) {
                    mobile_menu.classList.remove('active');
                }
                // Initiate smooth scroll
                var target_element = document.querySelector(hash);
                if (target_element) {
                    target_element.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    // 2. Mobile Navigation Toggle (Hamburger Menu)
    if (burger_menu && mobile_menu) {
        burger_menu.addEventListener('click', function () {
            // Toggle the 'active' class on the navigation list
            mobile_menu.classList.toggle('active');
        });
    }
    // 3. Form Submission Handling (Client-side validation and confirmation)
    if (contact_form) {
        contact_form.addEventListener('submit', function (e) {
            e.preventDefault();
            // Type casting inputs for correct value retrieval
            var name_input_element = contact_form.querySelector('input[name="name"]');
            var email_input_element = contact_form.querySelector('input[name="email"]');
            var name_input = (name_input_element === null || name_input_element === void 0 ? void 0 : name_input_element.value.trim()) || '';
            var email_input = (email_input_element === null || email_input_element === void 0 ? void 0 : email_input_element.value.trim()) || '';
            // --- Basic Client-Side Validation ---
            if (name_input === "" || email_input === "") {
                alert('Please ensure Name and Email fields are filled out.');
                return;
            }
            // In a real application, fetch API would send data here. 
            alert('Thank you for contacting BloomPoint! Sarah will be in touch shortly to discuss your growth strategy.');
            // Clear the form after simulated submission
            contact_form.reset();
        });
    }
});
