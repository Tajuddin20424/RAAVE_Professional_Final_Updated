document.addEventListener("DOMContentLoaded", function () {

    const contactForm =
        document.getElementById("contactForm");

    const formMessage =
        document.getElementById("formMessage");

    const newsletterForm =
        document.getElementById("newsletterForm");

    const newsletterEmail =
        document.getElementById("newsletterEmail");


    // ==========================================
    // CONTACT FORM
    // ==========================================

    if (contactForm) {

        contactForm.addEventListener(
            "submit",
            function (e) {

                e.preventDefault();


                const firstName =
                    document
                        .getElementById("firstName")
                        .value
                        .trim();


                if (!firstName) {

                    formMessage.textContent =
                        "Please enter your first name.";

                    document
                        .getElementById("firstName")
                        .focus();

                    return;
                }


                formMessage.textContent =
                    "Thank you. Your message has been received.";


                // Backend connect করার পরে
                // এখানে AJAX / fetch ব্যবহার করবেন.

            }
        );

    }


    // ==========================================
    // NEWSLETTER
    // ==========================================

    if (newsletterForm) {

        newsletterForm.addEventListener(
            "submit",
            function (e) {

                e.preventDefault();


                const email =
                    newsletterEmail
                        .value
                        .trim();


                if (!email) {

                    newsletterEmail.focus();

                    return;
                }


                alert(
                    "Thank you for subscribing."
                );


                newsletterEmail.value = "";

            }
        );

    }


    // ==========================================
    // MENU
    // ==========================================

    const menuBtn =
        document.getElementById("menuBtn");


    if (menuBtn) {

        menuBtn.addEventListener(
            "click",
            function () {

                console.log(
                    "Menu clicked"
                );

            }
        );

    }

});