document.addEventListener(
    "DOMContentLoaded",
    function () {


        // ==================================
        // FAQ ACCORDION
        // ==================================

        const faqItems =
            document.querySelectorAll(
                ".faq-item"
            );


        faqItems.forEach(
            function (item) {


                const question =
                    item.querySelector(
                        ".faq-question"
                    );


                question.addEventListener(
                    "click",
                    function () {


                        const isOpen =
                            item.classList.contains(
                                "active"
                            );


                        // Close all
                        faqItems.forEach(
                            function (faq) {

                                faq.classList.remove(
                                    "active"
                                );

                            }
                        );


                        // Open clicked
                        if (!isOpen) {

                            item.classList.add(
                                "active"
                            );

                        }


                    }
                );


            }
        );



        // ==================================
        // NEWSLETTER
        // ==================================

        const newsletterForm =
            document.getElementById(
                "newsletterForm"
            );


        const newsletterEmail =
            document.getElementById(
                "newsletterEmail"
            );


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


    }
);