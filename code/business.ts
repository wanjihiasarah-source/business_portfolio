// Define the standard project redirect functions globally (as defined in the HTML)
declare function view_kplc_project(): void;
declare function view_automation_project(): void;
//
// Ensure the script runs only after the entire document is loaded
document.addEventListener('DOMContentLoaded', (): void => {
    
    // --- Select DOM elements using snake_case IDs/Classes ---
    // Use type assertions (as HTMLAnchorElement, etc.) to ensure TS knows the element type
    const nav_links: NodeListOf<HTMLAnchorElement> = document.querySelectorAll('.main_nav a');
    const burger_menu: HTMLElement | null = document.querySelector('.burger_menu');
    const mobile_menu: HTMLUListElement | null = document.querySelector('.nav_links');
    const contact_form: HTMLFormElement | null = document.getElementById('contact_form') as HTMLFormElement;

    // 1. Smooth Scrolling for Navigation
    nav_links.forEach(link => {
        link.addEventListener('click', function(this: HTMLAnchorElement, e: Event): void {
            // Check if the link is an internal anchor link (starts with #)
            if (this.hash !== "" && this.hash.startsWith('#')) {
                e.preventDefault();
                const hash: string = this.hash;
                
                // Close mobile menu if open
                if (mobile_menu) {
                    mobile_menu.classList.remove('active');
                }

                // Initiate smooth scroll
                const target_element: HTMLElement | null = document.querySelector(hash);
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
        burger_menu.addEventListener('click', (): void => {
            // Toggle the 'active' class on the navigation list
            mobile_menu.classList.toggle('active');
        });
    }

    // 3. Form Submission Handling (Client-side validation and confirmation)
    if (contact_form) {
        contact_form.addEventListener('submit', function(e: Event): void {
            e.preventDefault();
            
            // Type casting inputs for correct value retrieval
            const name_input_element = contact_form.querySelector('input[name="name"]') as HTMLInputElement;
            const email_input_element = contact_form.querySelector('input[name="email"]') as HTMLInputElement;

            const name_input: string = name_input_element?.value.trim() || '';
            const email_input: string = email_input_element?.value.trim() || '';
            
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