document.addEventListener('DOMContentLoaded', function () {

    const readMoreButton = document.querySelector('.read-more');
    const additionalDescription = document.querySelector('.desc-more');

    if (readMoreButton && additionalDescription) {
        readMoreButton.addEventListener('click', function () {
            const isExpanded = readMoreButton.getAttribute('aria-expanded') === 'true';

            additionalDescription.hidden = isExpanded;
            readMoreButton.setAttribute('aria-expanded', String(!isExpanded));
            readMoreButton.textContent = isExpanded ? 'Read More' : 'Read Less';
        });
    }

    /* =====================================================
       PRODUCT IMAGE GALLERY
    ===================================================== */

    const mainImage =
        document.getElementById('mainProductImage');

    const thumbnails =
        document.querySelectorAll('.thumb');


    thumbnails.forEach(function (thumbnail) {

        thumbnail.addEventListener('click', function () {

            thumbnails.forEach(function (item) {
                item.classList.remove('active');
            });


            thumbnail.classList.add('active');


            const newImage =
                thumbnail.getAttribute('data-image');


            if (!mainImage || !newImage) {
                return;
            }


            mainImage.style.opacity = '0';


            setTimeout(function () {

                mainImage.src = newImage;

                mainImage.style.opacity = '1';

            }, 150);

        });

    });



    /* =====================================================
       SIZE SELECT
    ===================================================== */

    const sizeButtons =
        document.querySelectorAll('.sizes button');


    sizeButtons.forEach(function (button) {

        button.addEventListener('click', function () {

            sizeButtons.forEach(function (item) {
                item.classList.remove('on');
            });


            button.classList.add('on');

        });

    });



    /* =====================================================
       COLOR SELECT
    ===================================================== */

    const colorButtons =
        document.querySelectorAll('.colors button');

    const selectedColor =
        document.getElementById('selectedColor');


    colorButtons.forEach(function (button) {

        button.addEventListener('click', function () {

            colorButtons.forEach(function (item) {
                item.classList.remove('active');
            });


            button.classList.add('active');


            if (selectedColor) {

                selectedColor.textContent =
                    button.getAttribute('data-color') || '';

            }

        });

    });



    /* =====================================================
       QUANTITY
    ===================================================== */

    const minusButton =
        document.getElementById('minus');

    const plusButton =
        document.getElementById('plus');

    const quantityOutput =
        document.getElementById('qty');


    let quantity = 1;


    if (plusButton && quantityOutput) {

        plusButton.addEventListener('click', function () {

            quantity++;

            quantityOutput.textContent = quantity;

        });

    }


    if (minusButton && quantityOutput) {

        minusButton.addEventListener('click', function () {

            if (quantity > 1) {

                quantity--;

                quantityOutput.textContent = quantity;

            }

        });

    }



    /* =====================================================
       CONTACT AN ADVISOR
       Button click -> Call Us page (call.html)
       Call Us page er "×" button history.back() kore,
       tai close korle abar ei page e fire ashbe.
    ===================================================== */

    const advisorButton =
        document.getElementById('cartBtn');


    if (advisorButton) {

        advisorButton.addEventListener('click', function () {

            window.location.href = 'call.html';

        });

    }



    /* =====================================================
       WISHLIST
    ===================================================== */

    const wishlistButton =
        document.getElementById('productWishlist');


    if (wishlistButton) {

        wishlistButton.addEventListener(
            'click',
            function () {

                wishlistButton.classList.toggle('active');

                wishlistButton.setAttribute(
                    'aria-pressed',
                    String(wishlistButton.classList.contains('active'))
                );


                const icon =
                    wishlistButton.querySelector('i');


                if (!icon) {
                    return;
                }


                if (
                    wishlistButton.classList.contains('active')
                ) {

                    icon.classList.remove('fa-regular');

                    icon.classList.add('fa-solid');

                } else {

                    icon.classList.remove('fa-solid');

                    icon.classList.add('fa-regular');

                }

            }
        );

    }



    /* =====================================================
       SIZE (Louis Vuitton er moto)
       - "Please select a size" -> dan pash theke size list
       - size e click -> select hoy, button e lekha bodlay, drawer bondho
       - "Size Guide" -> same drawer e size guide
       - ×, kalo jaygay click ba Escape -> bondho
    ===================================================== */

    const sizeDrawer =
        document.getElementById('sizeDrawer');

    const sizeOverlay =
        document.getElementById('sizeDrawerOverlay');

    const sizeSelectBtn =
        document.getElementById('sizeSelectBtn');

    const sizeSelectText =
        document.getElementById('sizeSelectText');

    const sizeGuideToggle =
        document.getElementById('sizeGuideToggle');


    if (sizeDrawer && sizeOverlay) {

        const views =
            sizeDrawer.querySelectorAll('.dd-drawer-view');

        let lastOpener = null;
        let closeTimer = null;


        const showView = function (name) {

            views.forEach(function (view) {
                view.hidden = view.getAttribute('data-view') !== name;
            });

            const active =
                sizeDrawer.querySelector('.dd-drawer-view[data-view="' + name + '"]');

            if (active) {
                active.scrollTop = 0;
                const focusTarget = active.querySelector('[aria-checked="true"]') ||
                    active.querySelector('.dd-drawer-close');
                if (focusTarget) {
                    focusTarget.focus({ preventScroll: true });
                }
            }

        };


        const openDrawer = function (name, opener) {

            clearTimeout(closeTimer);

            lastOpener = opener || null;

            sizeDrawer.hidden = false;
            sizeOverlay.hidden = false;

            document.body.classList.add('dd-drawer-lock');

            if (sizeSelectBtn) { sizeSelectBtn.setAttribute('aria-expanded', 'true'); }
            if (sizeGuideToggle) { sizeGuideToggle.setAttribute('aria-expanded', 'true'); }

            requestAnimationFrame(function () {
                sizeDrawer.classList.add('open');
                sizeOverlay.classList.add('open');
            });

            showView(name);

        };


        const closeDrawer = function () {

            if (sizeDrawer.hidden) {
                return;
            }

            sizeDrawer.classList.remove('open');
            sizeOverlay.classList.remove('open');

            document.body.classList.remove('dd-drawer-lock');

            if (sizeSelectBtn) { sizeSelectBtn.setAttribute('aria-expanded', 'false'); }
            if (sizeGuideToggle) { sizeGuideToggle.setAttribute('aria-expanded', 'false'); }

            closeTimer = setTimeout(function () {
                sizeDrawer.hidden = true;
                sizeOverlay.hidden = true;
            }, 400);

            if (lastOpener) {
                lastOpener.focus({ preventScroll: true });
            }

        };


        if (sizeSelectBtn) {
            sizeSelectBtn.addEventListener('click', function () {
                openDrawer('select', sizeSelectBtn);
            });
        }

        if (sizeGuideToggle) {
            sizeGuideToggle.addEventListener('click', function () {
                openDrawer('guide', sizeGuideToggle);
            });
        }

        sizeOverlay.addEventListener('click', closeDrawer);

        sizeDrawer.querySelectorAll('.dd-drawer-close').forEach(function (button) {
            button.addEventListener('click', closeDrawer);
        });

        sizeDrawer.querySelectorAll('[data-go]').forEach(function (button) {
            button.addEventListener('click', function () {
                showView(button.getAttribute('data-go'));
            });
        });

        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape' && !sizeDrawer.hidden) {
                closeDrawer();
            }
        });


        /* ---------- size select ---------- */
        const sizeChoices =
            sizeDrawer.querySelectorAll('.dd-size-list button');

        const guideRows =
            sizeDrawer.querySelectorAll('.dd-guide-table tbody tr');

        sizeChoices.forEach(function (choice) {

            choice.addEventListener('click', function () {

                sizeChoices.forEach(function (item) {
                    item.setAttribute('aria-checked', 'false');
                });

                choice.setAttribute('aria-checked', 'true');

                const size = choice.getAttribute('data-size');
                const intl = choice.getAttribute('data-int');

                if (sizeSelectText) {
                    sizeSelectText.textContent = 'Size ' + size + ' (' + intl + ')';
                }

                if (sizeSelectBtn) {
                    sizeSelectBtn.classList.add('has-size');
                }

                guideRows.forEach(function (row) {
                    row.classList.toggle('is-selected', row.getAttribute('data-size') === size);
                });

                setTimeout(closeDrawer, 250);

            });

        });


        /* ---------- guide tabs ---------- */
        const guideTabs =
            sizeDrawer.querySelectorAll('.dd-guide-tabs [role="tab"]');

        guideTabs.forEach(function (tab) {

            tab.addEventListener('click', function () {

                guideTabs.forEach(function (other) {
                    const isMe = other === tab;
                    other.classList.toggle('active', isMe);
                    other.setAttribute('aria-selected', String(isMe));
                    const panel = document.getElementById(other.getAttribute('aria-controls'));
                    if (panel) {
                        panel.hidden = !isMe;
                    }
                });

            });

        });


        /* ---------- cm / inches ---------- */
        const unitButtons =
            sizeDrawer.querySelectorAll('.dd-unit-switch button');

        const measureCells =
            sizeDrawer.querySelectorAll('td[data-cm]');

        unitButtons.forEach(function (button) {

            button.addEventListener('click', function () {

                const unit = button.getAttribute('data-unit');

                unitButtons.forEach(function (other) {
                    const isMe = other === button;
                    other.classList.toggle('active', isMe);
                    other.setAttribute('aria-pressed', String(isMe));
                });

                measureCells.forEach(function (cell) {
                    const cm = parseFloat(cell.getAttribute('data-cm'));
                    cell.textContent = unit === 'in'
                        ? (Math.round((cm / 2.54) * 10) / 10).toString()
                        : cm.toString();
                });

            });

        });

    }



    /* =====================================================
       ACCORDION
    ===================================================== */

    const accordionItems =
        document.querySelectorAll('.accordion-item');


    accordionItems.forEach(function (item) {

        const button =
            item.querySelector('.accordion-button');

        const icon =
            item.querySelector('.accordion-icon');


        if (!button) {
            return;
        }


        button.addEventListener('click', function () {

            const isOpen =
                item.classList.contains('active');


            accordionItems.forEach(function (otherItem) {

                otherItem.classList.remove('active');


                const otherIcon =
                    otherItem.querySelector(
                        '.accordion-icon'
                    );


                if (otherIcon) {
                    otherIcon.textContent = '+';
                }

            });


            if (!isOpen) {

                item.classList.add('active');


                if (icon) {
                    icon.textContent = '−';
                }

            }

        });

    });



    /* =====================================================
       SIDE MENU
    ===================================================== */

    const menuButton =
        document.getElementById('ddMenuBtn');

    const menuClose =
        document.getElementById('ddMenuClose');

    const sideMenu =
        document.getElementById('ddSideMenu');

    const menuOverlay =
        document.getElementById('ddMenuOverlay');


    function openMenu() {

        if (sideMenu) {
            sideMenu.classList.add('open');
        }


        if (menuOverlay) {
            menuOverlay.classList.add('open');
        }


        document.body.style.overflow =
            'hidden';

    }


    function closeMenu() {

        if (sideMenu) {
            sideMenu.classList.remove('open');
        }


        if (menuOverlay) {
            menuOverlay.classList.remove('open');
        }


        document.body.style.overflow =
            '';

    }


    if (menuButton) {

        menuButton.addEventListener(
            'click',
            openMenu
        );

    }


    if (menuClose) {

        menuClose.addEventListener(
            'click',
            closeMenu
        );

    }


    if (menuOverlay) {

        menuOverlay.addEventListener(
            'click',
            closeMenu
        );

    }



    /* =====================================================
       NEWSLETTER
    ===================================================== */

    const newsletterForm =
        document.getElementById('newsletterForm');


    if (newsletterForm) {

        newsletterForm.addEventListener(
            'submit',
            function (event) {

                event.preventDefault();


                const email =
                    document.getElementById(
                        'newsletterEmail'
                    );


                if (!email || email.value.trim() === '') {
                    return;
                }


                alert(
                    'Thank you for joining RAAVE.'
                );


                email.value = '';

            }
        );

    }

});