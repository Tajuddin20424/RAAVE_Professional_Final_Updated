/* Help pages: country label (contact_us.html) + email form (email_us.html) */
(function () {
    var select = document.getElementById("countrySelect");
    var zone = document.getElementById("contactZone");
    if (select && zone) {
        select.addEventListener("change", function () {
            zone.textContent = select.value;
        });
    }

    var faqSearch = document.getElementById("faqSearch");
    if (faqSearch) {
        faqSearch.addEventListener("input", function () {
            var term = faqSearch.value.trim().toLowerCase();
            document.querySelectorAll(".faq-q").forEach(function (q) {
                q.hidden = term !== "" && q.textContent.toLowerCase().indexOf(term) === -1;
            });
        });
    }

    var form = document.getElementById("emailUsForm");
    if (form) {
        form.addEventListener("submit", function (event) {
            event.preventDefault();
            var error = document.getElementById("emailError");
            var valid = true;
            form.querySelectorAll("[required]").forEach(function (field) {
                if (!field.value.trim() || !field.checkValidity()) {
                    valid = false;
                }
            });
            error.hidden = valid;
            if (!valid) {
                return;
            }
            form.reset();
            form.hidden = true;
            document.getElementById("emailSuccess").hidden = false;
        });
    }
})();
