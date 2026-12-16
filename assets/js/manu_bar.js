document.addEventListener(
    "DOMContentLoaded",
    function () {


        const menuLinks =
            document.querySelectorAll(
                ".menu-link"
            );


        menuLinks.forEach(
            function (link) {


                link.addEventListener(
                    "click",
                    function (event) {


                        // href="#" থাকার কারণে
                        // page jump বন্ধ করবে
                        if (
                            this.getAttribute("href") === "#"
                        ) {
                            event.preventDefault();
                        }


                        // আগের active remove
                        menuLinks.forEach(
                            function (item) {

                                item.classList.remove(
                                    "active"
                                );

                            }
                        );


                        // clicked item active
                        this.classList.add(
                            "active"
                        );


                    }
                );


            }
        );


    }
);