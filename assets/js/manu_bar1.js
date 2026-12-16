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
                    function () {


                        // Remove previous active
                        menuLinks.forEach(
                            function (item) {

                                item.classList.remove(
                                    "active"
                                );

                            }
                        );


                        // Add active to clicked menu
                        this.classList.add(
                            "active"
                        );


                    }
                );


            }
        );


    }
);