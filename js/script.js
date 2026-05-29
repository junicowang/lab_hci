/* ============================================================
   GameStoB - JavaScript
   Features:
   - Responsive hamburger menu
   - Purchase form validation (5 kinds, NO regular expression)
   - Catalog filter
   - Store open/close status
   ============================================================ */

// ---- Hamburger Menu Toggle ----
document.addEventListener('DOMContentLoaded', function () {
    var hamburger = document.querySelector('.hamburger');
    var navList = document.querySelector('.nav-list');

    if (hamburger && navList) {
        hamburger.addEventListener('click', function () {
            hamburger.classList.toggle('active');
            navList.classList.toggle('active');
        });

        // Close menu when clicking a nav link
        var navLinks = navList.querySelectorAll('a');
        for (var i = 0; i < navLinks.length; i++) {
            navLinks[i].addEventListener('click', function () {
                hamburger.classList.remove('active');
                navList.classList.remove('active');
            });
        }
    }

    // ---- Catalog Filter ----
    var filterBtns = document.querySelectorAll('.filter-btn');
    var gameCards = document.querySelectorAll('.game-card');

    for (var i = 0; i < filterBtns.length; i++) {
        filterBtns[i].addEventListener('click', function () {
            // Remove active from all
            for (var j = 0; j < filterBtns.length; j++) {
                filterBtns[j].classList.remove('active');
            }
            this.classList.add('active');

            var filter = this.getAttribute('data-filter');

            for (var k = 0; k < gameCards.length; k++) {
                if (filter === 'all') {
                    gameCards[k].style.display = 'block';
                } else {
                    var genre = gameCards[k].getAttribute('data-genre');
                    if (genre === filter) {
                        gameCards[k].style.display = 'block';
                    } else {
                        gameCards[k].style.display = 'none';
                    }
                }
            }
        });
    }

    // ---- Cart System ----
    var cartItems = [];
    var cartCountEl = document.getElementById('cartCount');

    function updateCartDisplay() {
        if (cartCountEl) {
            var totalQty = 0;
            for (var i = 0; i < cartItems.length; i++) {
                totalQty += cartItems[i].qty;
            }
            cartCountEl.textContent = totalQty;
        }
    }

    function getCartTotal() {
        var total = 0;
        for (var i = 0; i < cartItems.length; i++) {
            total += cartItems[i].price * cartItems[i].qty;
        }
        return total;
    }

    function getCartQty() {
        var total = 0;
        for (var i = 0; i < cartItems.length; i++) {
            total += cartItems[i].qty;
        }
        return total;
    }

    // ---- Block purchase if cart is 0 ----
    var navCartLink = document.getElementById('navCart');
    if (navCartLink) {
        navCartLink.addEventListener('click', function (e) {
            var totalQty = getCartQty();
            if (totalQty === 0) {
                e.preventDefault();
                alert('Your cart is empty! Please add at least one game before proceeding to purchase.');
            } else {
                e.preventDefault();
                var total = getCartTotal().toFixed(2);
                window.location.href = 'purchase.html?items=' + totalQty + '&total=' + total;
            }
        });
    }

    // ---- Block Purchase nav link if cart is empty ----
    var navLinks = document.querySelectorAll('.nav-list a');
    for (var i = 0; i < navLinks.length; i++) {
        if (navLinks[i].getAttribute('href') === 'purchase.html' && !navLinks[i].classList.contains('nav-cart')) {
            navLinks[i].addEventListener('click', function (e) {
                // Check if on purchase page already (no cart system)
                if (!cartCountEl) return;

                var totalQty = getCartQty();
                if (totalQty === 0) {
                    e.preventDefault();
                    alert('Please add at least one game to your cart before proceeding to purchase.');
                } else {
                    e.preventDefault();
                    var total = getCartTotal().toFixed(2);
                    window.location.href = 'purchase.html?items=' + totalQty + '&total=' + total;
                }
            });
        }
    }


    // Toggle quantity selector on card click
    var gameCardsAll = document.querySelectorAll('.game-card');
    for (var i = 0; i < gameCardsAll.length; i++) {
        gameCardsAll[i].addEventListener('click', function (e) {
            // Don't toggle if clicking qty buttons
            if (e.target.closest('.game-card-qty')) return;

            var qtyBox = this.querySelector('.game-card-qty');
            if (qtyBox) {
                // Close all other open qty boxes
                var allQty = document.querySelectorAll('.game-card-qty.show');
                for (var j = 0; j < allQty.length; j++) {
                    if (allQty[j] !== qtyBox) {
                        allQty[j].classList.remove('show');
                        allQty[j].querySelector('.qty-value').textContent = '1';
                    }
                }
                qtyBox.classList.toggle('show');
            }
        });
    }

    // Quantity minus buttons
    var minusBtns = document.querySelectorAll('.qty-minus');
    for (var i = 0; i < minusBtns.length; i++) {
        minusBtns[i].addEventListener('click', function (e) {
            e.stopPropagation();
            var valueEl = this.parentElement.querySelector('.qty-value');
            var current = parseInt(valueEl.textContent);
            if (current > 1) {
                valueEl.textContent = current - 1;
            } else {
                // Cancel - close the qty box
                valueEl.textContent = '1';
                this.parentElement.classList.remove('show');
            }
        });
    }

    // Quantity plus buttons
    var plusBtns = document.querySelectorAll('.qty-plus');
    for (var i = 0; i < plusBtns.length; i++) {
        plusBtns[i].addEventListener('click', function (e) {
            e.stopPropagation();
            var valueEl = this.parentElement.querySelector('.qty-value');
            var current = parseInt(valueEl.textContent);
            if (current < 99) {
                valueEl.textContent = current + 1;
            }
        });
    }

    // Add to cart buttons
    var addBtns = document.querySelectorAll('.qty-add');
    for (var i = 0; i < addBtns.length; i++) {
        addBtns[i].addEventListener('click', function (e) {
            e.stopPropagation();
            var qtyBox = this.parentElement;
            var valueEl = qtyBox.querySelector('.qty-value');
            var qty = parseInt(valueEl.textContent);

            var card = this.closest('.game-card') || this.closest('.dlc-card');
            var name = '';
            var price = 0;

            if (card.classList.contains('game-card')) {
                name = card.querySelector('.game-card-title').textContent;
                var priceText = card.querySelector('.game-card-price').textContent;
                price = parseFloat(priceText.replace(/[^0-9.]/g, '')) || 0;
            } else {
                name = card.querySelector('.dlc-card-title').textContent;
                var priceText = card.querySelector('.dlc-card-price').textContent;
                price = parseFloat(priceText.replace(/[^0-9.]/g, '')) || 0;
            }

            cartItems.push({ name: name, price: price, qty: qty });
            updateCartDisplay();

            // Reset and close
            valueEl.textContent = '1';
            qtyBox.classList.remove('show');
        });
    }

    // ---- DLC card toggle qty ----
    var dlcCards = document.querySelectorAll('.dlc-card');
    for (var i = 0; i < dlcCards.length; i++) {
        dlcCards[i].addEventListener('click', function (e) {
            if (e.target.closest('.dlc-card-qty')) return;

            var qtyBox = this.querySelector('.dlc-card-qty');
            if (qtyBox) {
                var allQty = document.querySelectorAll('.dlc-card-qty.show');
                for (var j = 0; j < allQty.length; j++) {
                    if (allQty[j] !== qtyBox) {
                        allQty[j].classList.remove('show');
                        allQty[j].querySelector('.qty-value').textContent = '1';
                    }
                }
                qtyBox.classList.toggle('show');
            }
        });
    }

    // ---- Location Open/Close Status ----
    var statusElements = document.querySelectorAll('.location-status');
    var now = new Date();
    var currentHour = now.getHours();

    for (var i = 0; i < statusElements.length; i++) {
        var openHour = parseInt(statusElements[i].getAttribute('data-open'));
        var closeHour = parseInt(statusElements[i].getAttribute('data-close'));

        if (currentHour >= openHour && currentHour < closeHour) {
            statusElements[i].textContent = 'Open Now';
            statusElements[i].classList.add('open');
            statusElements[i].classList.remove('closed');
        } else {
            statusElements[i].textContent = 'Closed';
            statusElements[i].classList.add('closed');
            statusElements[i].classList.remove('open');
        }
    }

    // ---- Read cart data on Purchase page ----
    var orderSummary = document.getElementById('orderSummary');
    if (orderSummary) {
        var urlParams = new URLSearchParams(window.location.search);
        var items = urlParams.get('items');
        var total = urlParams.get('total');

        if (items && total) {
            orderSummary.classList.add('show');
            orderSummary.innerHTML =
                '<div class="order-summary-row">' +
                '<span>Items in cart</span>' +
                '<span>' + items + ' game(s)</span>' +
                '</div>' +
                '<div class="order-summary-total">' +
                '<span>Total Payment</span>' +
                '<span>$' + total + '</span>' +
                '</div>';
        }
    }


    // ---- Purchase Form Validation ----
    var purchaseForm = document.getElementById('purchaseForm');

    if (purchaseForm) {
        purchaseForm.addEventListener('submit', function (e) {
            e.preventDefault();
            var isValid = true;

            // Clear previous errors
            var errorMsgs = document.querySelectorAll('.error-message');
            for (var i = 0; i < errorMsgs.length; i++) {
                errorMsgs[i].classList.remove('show');
                errorMsgs[i].textContent = '';
            }
            var controls = document.querySelectorAll('.form-control');
            for (var i = 0; i < controls.length; i++) {
                controls[i].classList.remove('error');
                controls[i].classList.remove('valid');
            }

            /*
             * =============================================
             * 5 KINDS OF VALIDATION (without regex)
             * 1. Empty field check (required)
             * 2. String length check (min/max)
             * 3. Numeric-only check (char by char)
             * 4. Select option check (must choose)
             * 5. Checkbox check (must be checked)
             * =============================================
             */

            // --- Get form elements ---
            var fullName = document.getElementById('fullName');
            var email = document.getElementById('email');
            var cardNumber = document.getElementById('cardNumber');
            var expiryMonth = document.getElementById('expiryMonth');
            var expiryYear = document.getElementById('expiryYear');
            var cvv = document.getElementById('cvv');
            var paymentMethod = document.getElementById('paymentMethod');
            var agreeTerms = document.getElementById('agreeTerms');
            var address = document.getElementById('address');

            // -----------------------------------------------
            // VALIDATION 1: Empty field check (required)
            // -----------------------------------------------
            if (fullName.value.trim().length === 0) {
                showError(fullName, 'Full name is required.');
                isValid = false;
            }
            
            // Check name is alphabet only (no numbers)
            if (fullName.value.trim().length > 0) {
                var nameVal = fullName.value.trim();
                var nameValid = true;
                for (var i = 0; i < nameVal.length; i++) {
                    var c = nameVal.charCodeAt(i);
                    // Allow a-z, A-Z, and space only
                    var isLower = (c >= 97 && c <= 122);
                    var isUpper = (c >= 65 && c <= 90);
                    var isSpace = (c === 32);
                    if (!isLower && !isUpper && !isSpace) {
                        nameValid = false;
                        break;
                    }
                }
                if (!nameValid) {
                    showError(fullName, 'Name must contain only letters and spaces.');
                    isValid = false;
                }
            }

            if (email.value.trim().length === 0) {
                showError(email, 'Email is required.');
                isValid = false;
            } else {
                // Email validation without regex:
                // Check if it contains exactly one '@' and at least one '.' after '@'
                var atCount = 0;
                var atIndex = -1;
                for (var i = 0; i < email.value.length; i++) {
                    if (email.value.charAt(i) === '@') {
                        atCount++;
                        atIndex = i;
                    }
                }
                var dotAfterAt = false;
                if (atIndex > 0) {
                    for (var i = atIndex + 1; i < email.value.length; i++) {
                        if (email.value.charAt(i) === '.') {
                            dotAfterAt = true;
                            break;
                        }
                    }
                }
                if (atCount !== 1 || atIndex === 0 || !dotAfterAt) {
                    showError(email, 'Please enter a valid email address.');
                    isValid = false;
                }
            }

            if (address.value.trim().length === 0) {
                showError(address, 'Billing address is required.');
                isValid = false;
            }

            // -----------------------------------------------
            // VALIDATION 2: String length check (min/max)
            // -----------------------------------------------
            if (fullName.value.trim().length > 0 && fullName.value.trim().length < 3) {
                showError(fullName, 'Name must be at least 3 characters.');
                isValid = false;
            }

            if (cardNumber.value.trim().length !== 16) {
                showError(cardNumber, 'Card number must be exactly 16 digits.');
                isValid = false;
            }

            if (cvv.value.trim().length < 3 || cvv.value.trim().length > 4) {
                showError(cvv, 'CVV must be 3 or 4 digits.');
                isValid = false;
            }

            // -----------------------------------------------
            // VALIDATION 3: Numeric-only check (char by char)
            // -----------------------------------------------
            if (cardNumber.value.trim().length > 0) {
                var cardDigits = cardNumber.value.trim();
                var allDigits = true;
                for (var i = 0; i < cardDigits.length; i++) {
                    var charCode = cardDigits.charCodeAt(i);
                    // ASCII 48 = '0', 57 = '9'
                    if (charCode < 48 || charCode > 57) {
                        allDigits = false;
                        break;
                    }
                }
                if (!allDigits) {
                    showError(cardNumber, 'Card number must contain only digits.');
                    isValid = false;
                }
            }

            if (cvv.value.trim().length > 0) {
                var cvvDigits = cvv.value.trim();
                var allCvvDigits = true;
                for (var i = 0; i < cvvDigits.length; i++) {
                    var charCode = cvvDigits.charCodeAt(i);
                    if (charCode < 48 || charCode > 57) {
                        allCvvDigits = false;
                        break;
                    }
                }
                if (!allCvvDigits) {
                    showError(cvv, 'CVV must contain only digits.');
                    isValid = false;
                }
            }

            // Expiry year - numeric check
            if (expiryYear.value.trim().length > 0) {
                var yearDigits = expiryYear.value.trim();
                var allYearDigits = true;
                for (var i = 0; i < yearDigits.length; i++) {
                    var charCode = yearDigits.charCodeAt(i);
                    if (charCode < 48 || charCode > 57) {
                        allYearDigits = false;
                        break;
                    }
                }
                if (!allYearDigits || yearDigits.length !== 4) {
                    showError(expiryYear, 'Enter a valid 4-digit year.');
                    isValid = false;
                } else {
                    var yearNum = parseInt(yearDigits);
                    var currentYear = new Date().getFullYear();
                    if (yearNum < currentYear || yearNum > currentYear + 10) {
                        showError(expiryYear, 'Year must be between ' + currentYear + ' and ' + (currentYear + 10) + '.');
                        isValid = false;
                    } else if (expiryMonth.value !== '') {
                        var monthNum = parseInt(expiryMonth.value);
                        var currentMonth = new Date().getMonth() + 1;
                        if (yearNum === currentYear && monthNum < currentMonth) {
                            showError(expiryMonth, 'Card has expired.');
                            isValid = false;
                        } 
                    }
                }
            }
            
            // -----------------------------------------------
            // VALIDATION 4: Select option check (must choose)
            // -----------------------------------------------
            if (paymentMethod.value === '') {
                showError(paymentMethod, 'Please select a payment method.');
                isValid = false;
            }

            if (expiryMonth.value === '') {
                showError(expiryMonth, 'Please select expiry month.');
                isValid = false;
            }

            // -----------------------------------------------
            // VALIDATION 5: Checkbox check (must be checked)
            // -----------------------------------------------
            if (!agreeTerms.checked) {
                var termsError = document.getElementById('agreeTermsError');
                if (termsError) {
                    termsError.textContent = 'You must agree to the terms and conditions.';
                    termsError.classList.add('show');
                }
                isValid = false;
            }

            // Mark valid fields
            if (isValid) {
                for (var i = 0; i < controls.length; i++) {
                    controls[i].classList.add('valid');
                }
                alert('Payment submitted successfully! Thank you for your purchase.');
                purchaseForm.reset();
                // Remove valid class after reset
                for (var i = 0; i < controls.length; i++) {
                    controls[i].classList.remove('valid');
                }
            }
        });
    }

    /**
     * Show error message for a form field
     */
    function showError(field, message) {
        field.classList.add('error');
        var errorEl = field.parentElement.querySelector('.error-message');
        if (errorEl) {
            errorEl.textContent = message;
            errorEl.classList.add('show');
        }
    }
});
