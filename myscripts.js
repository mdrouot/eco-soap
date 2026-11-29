/* =====================================================================
   EcoBrand - myscripts.js
   ONE JavaScript file for the whole website (JS Guide, section 1.1).
   It is linked in the <head> of every page with "defer", so the browser
   runs it only after the whole page has loaded.

   How to read this file:
   - section 1  = code used by every page (footer year, cart counter, eco mode)
   - sections 2 to 12 = one section per page (the page name is in the title)
   - each function is started by an HTML attribute such as
     onclick="addToCart('coffee', 'Coffee Soap')" or onsubmit="return registerCustomer()"
   - "return false;" at the end of a form function stops the page from reloading
     (JS Guide, section 2)

   Things that go beyond the JS Guide are explained in a comment where they
   are used: localStorage, functions with parameters (the values in brackets),
   .checked, .includes(), .toLowerCase(), .toUpperCase(), oninput and style.order.
   ===================================================================== */


/* =====================================================================
   1. CODE USED BY EVERY PAGE
   ===================================================================== */

// Prices of our soaps in euros (French VAT of 20% included).
// They are written only once here, so the cart and the payment form always use the same prices.
const coffeePrice = 7.90;
const aloePrice = 8.50;
const rosePrice = 9.90;
const lavenderPrice = 8.90;
const olivePrice = 7.50;
const matchaPrice = 9.50;

// Shows a red error message in the paragraph with the id "boxId".
// boxId and text are "parameters": the values we give when we call the function,
// for example showError("loginResult", "Please complete all fields.")
function showError(boxId, text) {
    const box = document.getElementById(boxId);
    box.innerHTML = text;
    box.style.color = "#b3261e";
}

// Same idea, but in green for a success message.
function showSuccess(boxId, text) {
    const box = document.getElementById(boxId);
    box.innerHTML = text;
    box.style.color = "#1c6b3c";
}

// Runs once on every page (it is called at the very bottom of this file).
function startPage() {
    // 1. Write the current year in the footer (JS Guide 1.8)
    document.getElementById("year").innerHTML = new Date().getFullYear();

    // 2. Show how many soaps are in the cart, in the navigation bar
    updateCartCount();

    // 3. Switch eco mode on if the visitor chose it on another page.
    // localStorage is a small storage space inside the browser: what we save there
    // is still available on the other pages and after a refresh.
    // Source: https://www.w3schools.com/jsref/prop_win_localstorage.asp
    if (localStorage.getItem("ecoMode") === "on") {
        document.body.classList.add("eco-mode");
    }

    // 4. Some pages need their content filled in when they open.
    // getElementById gives "null" when the element is not on the page,
    // so we only run the function on the page that has the element.
    if (document.getElementById("cartTable") !== null) {
        showCart();
    }
    if (document.getElementById("orderSubtotal") !== null) {
        showOrderSummary();
    }
}

// Eco mode: hides decorative photos and animations to make the page lighter.
// The class "eco-mode" is described in style.css (section 17).
function toggleEcoMode() {
    // 1. Add the class to <body> if it is missing, remove it if it is there (JS Guide 1.6)
    document.body.classList.toggle("eco-mode");

    // 2. Remember the choice for the other pages
    if (localStorage.getItem("ecoMode") === "on") {
        localStorage.setItem("ecoMode", "off");
    } else {
        localStorage.setItem("ecoMode", "on");
    }
}


/* =====================================================================
   2. SHOPPING CART - shared by products.html, product.html, cart.html, regpay.html
   The cart is saved in localStorage with one entry per soap:
   "coffeeQty", "aloeQty", "roseQty", "lavenderQty", "oliveQty", "matchaQty".
   ===================================================================== */

// Gives the quantity of one soap saved in the cart.
// localStorage only stores text, so Number() turns it back into a number.
// When nothing is saved yet, getItem gives null and Number(null) gives 0.
function getQuantity(product) {
    return Number(localStorage.getItem(product + "Qty"));
}

// Total number of soaps in the cart
function getItemCount() {
    const count = getQuantity("coffee") + getQuantity("aloe") + getQuantity("rose") +
        getQuantity("lavender") + getQuantity("olive") + getQuantity("matcha");
    return count;
}

// Total price of the cart: quantity x price for each soap, then everything added up
function getCartSubtotal() {
    const subtotal = getQuantity("coffee") * coffeePrice +
        getQuantity("aloe") * aloePrice +
        getQuantity("rose") * rosePrice +
        getQuantity("lavender") * lavenderPrice +
        getQuantity("olive") * olivePrice +
        getQuantity("matcha") * matchaPrice;
    return subtotal;
}

// Writes the number of soaps next to "Cart" in the navigation bar
function updateCartCount() {
    document.getElementById("cartCount").innerHTML = getItemCount();
}

// Called by the "Add to cart" buttons, for example onclick="addToCart('coffee', 'Coffee Soap')"
function addToCart(product, productName) {
    // 1. Read the current quantity and add one
    const newQuantity = getQuantity(product) + 1;

    // 2. Save the new quantity in the browser
    localStorage.setItem(product + "Qty", newQuantity);

    // 3. Update the counter and confirm on the page
    updateCartCount();
    showSuccess("cartMessage", productName + " added to your cart (" + newQuantity +
        " in total). <a href=\"cart.html\">View my cart</a>");
}


/* =====================================================================
   3. CART PAGE - cart.html
   ===================================================================== */

// Fills one line of the cart table: the quantity box and the line total
function showLine(product, price) {
    const quantity = getQuantity(product);
    document.getElementById(product + "Input").value = quantity;
    document.getElementById(product + "Line").innerHTML = "€" + (quantity * price).toFixed(2);
}

// Fills the whole cart table (called when cart.html opens)
function showCart() {
    // 1. One line per soap
    showLine("coffee", coffeePrice);
    showLine("aloe", aloePrice);
    showLine("rose", rosePrice);
    showLine("lavender", lavenderPrice);
    showLine("olive", olivePrice);
    showLine("matcha", matchaPrice);

    // 2. Subtotal and number of soaps
    document.getElementById("cartSubtotal").innerHTML = "€" + getCartSubtotal().toFixed(2);
    document.getElementById("cartItems").innerHTML = getItemCount();

    // 3. Short message if the cart is empty
    if (getItemCount() === 0) {
        document.getElementById("cartStatus").innerHTML =
            "Your cart is empty. <a href=\"products.html\">Discover our soaps</a>";
    }
}

// Saves the number typed in one quantity box.
// Gives back true if the value was correct, false if it was refused.
function saveQuantity(product) {
    const quantity = Number(document.getElementById(product + "Input").value);

    // The quantity must be a whole number of 0 or more.
    // "%" gives the remainder of a division: 2.5 % 1 = 0.5, so 2.5 is not a whole number.
    if (isNaN(quantity) || quantity < 0 || quantity % 1 !== 0) {
        return false;
    }
    localStorage.setItem(product + "Qty", quantity);
    return true;
}

// Called each time the customer changes a quantity box, for example
// oninput="changeQuantity('coffee')": the cart updates straight away, without any button.
// "oninput" runs the function at every change in the box (typing or the small arrows).
// Source: https://www.w3schools.com/jsref/event_oninput.asp
function changeQuantity(product) {
    // 1. While the customer is still typing, the box can be empty: wait for a number
    if (document.getElementById(product + "Input").value === "") {
        return;
    }

    // 2. Save the new quantity, or explain why it was refused
    if (saveQuantity(product)) {
        showSuccess("cartStatus", "Your cart has been updated.");
    } else {
        showError("cartStatus", "Please use a whole number of 0 or more. This value was not saved.");
        return;
    }

    // 3. Redraw the table and the counter in the navigation bar
    showCart();
    updateCartCount();
}

// Puts every quantity back to 0 (used by "Empty my cart" and after a payment)
function emptyCart() {
    localStorage.setItem("coffeeQty", 0);
    localStorage.setItem("aloeQty", 0);
    localStorage.setItem("roseQty", 0);
    localStorage.setItem("lavenderQty", 0);
    localStorage.setItem("oliveQty", 0);
    localStorage.setItem("matchaQty", 0);
    updateCartCount();
}

// "Empty my cart" button
function clearCart() {
    emptyCart();
    showCart();
}


/* =====================================================================
   4. CARBON FOOTPRINT CALCULATOR - products.html
   Based on the EcoBrand carbon calculator of the JS Guide (section 3)
   and on the method of the EcoBrand case (section 6.3):
   CO2 (kg) = weight (tonnes) x distance (km) x emission factor (kg CO2 per tonne-km)
   ===================================================================== */

// Fills the distance and the transport mode with an example journey
// (called by onchange on the "Example journey" drop-down list)
function fillJourney() {
    const journey = document.getElementById("journey").value;

    // Approximate distances: two deliveries from our hub in Lyon, the real journey
    // of our matcha (by sea), and the same journey by plane only to compare
    if (journey === "paris") {
        document.getElementById("distance").value = 465;
        document.getElementById("transport").value = "road";
    } else if (journey === "lille") {
        document.getElementById("distance").value = 690;
        document.getElementById("transport").value = "road";
    } else if (journey === "matchaSea") {
        document.getElementById("distance").value = 16000;
        document.getElementById("transport").value = "sea";
    } else if (journey === "matchaAir") {
        document.getElementById("distance").value = 9800;
        document.getElementById("transport").value = "air";
    }
}

function calculateCarbon() {
    // 1. Read the inputs and convert them from text to numbers
    const soaps = Number(document.getElementById("soaps").value);
    const weight = Number(document.getElementById("weight").value);       // kg per soap
    const distance = Number(document.getElementById("distance").value);   // km
    const transport = document.getElementById("transport").value;         // "road", "sea" or "air"
    const resultBox = document.getElementById("result");

    // 2. Validate: every value must be a number greater than 0
    if (isNaN(soaps) || isNaN(weight) || isNaN(distance) || soaps <= 0 || weight <= 0 || distance <= 0) {
        resultBox.innerHTML = "Please enter a number above 0 in every box.";
        resultBox.style.color = "#b3261e";
        return false;
    }

    // 3. Choose the emission factor (kg of CO2 per tonne-km) with if / else if / else
    // Source: McKinnon, A., Browne, M., Whiteing, A. & Piecyk, M. (2015). Green Logistics:
    // Improving the Environmental Sustainability of Logistics (3rd ed.). Kogan Page.
    // Factors quoted in the EcoBrand case (SAGE Business Cases), section 6.3.
    let factor;
    let modeName;
    if (transport === "sea") {
        factor = 0.008;
        modeName = "sea freight";
    } else if (transport === "road") {
        factor = 0.12;
        modeName = "road freight";
    } else {
        factor = 0.21;
        modeName = "air freight";
    }

    // 4. Calculate
    const tonnes = soaps * weight / 1000;              // kg -> tonnes
    const totalKg = tonnes * distance * factor;
    const seaKg = tonnes * distance * 0.008;           // the same trip by sea, for comparison

    // 5. Choose a rating with if / else if / else
    let rating;
    if (totalKg <= 0.05) {
        rating = "Low impact";
        resultBox.style.color = "#1c6b3c";             // green
    } else if (totalKg <= 0.5) {
        rating = "Medium impact";
        resultBox.style.color = "#8a5a00";             // orange-brown
    } else {
        rating = "High impact";
        resultBox.style.color = "#b3261e";             // red (JS Guide, "Try it" a)
    }

    // 6. Show the result on the page (the raw data becomes information)
    let message = "Transporting " + soaps + " soap(s) of " + weight + " kg over " + distance +
        " km by " + modeName + " emits about " + totalKg.toFixed(3) + " kg of CO2 (" +
        (totalKg * 1000).toFixed(1) + " g). " + rating + ".";

    // If the visitor did not choose the sea, compare with the sea
    if (transport !== "sea") {
        message = message + "<br>By sea, the same journey would emit " + seaKg.toFixed(3) +
            " kg of CO2 (" + (seaKg * 1000).toFixed(1) + " g): " + (totalKg / seaKg).toFixed(0) + " times less.";
    }
    resultBox.innerHTML = message;

    // 7. Style the result with a CSS class (JS Guide, "Try it" d)
    resultBox.classList.add("result-box");
    return false;
}

// "Reset" button (JS Guide, "Try it" b)
function resetCarbon() {
    document.getElementById("soaps").value = 1;
    document.getElementById("weight").value = 0.12;
    document.getElementById("distance").value = "";
    document.getElementById("transport").value = "road";
    document.getElementById("journey").value = "";
    document.getElementById("result").innerHTML = "";
    // classList.remove takes the class away again (the opposite of classList.add)
    document.getElementById("result").classList.remove("result-box");
}


/* =====================================================================
   5. "WHICH SOAP IS RIGHT FOR YOU?" QUIZ - product.html
   A small "expert system" (Session 8): rules written by hand with
   if / else if / else. It does not learn: it is not machine learning.
   ===================================================================== */

// Puts one product sheet back in its normal place, without the green frame
function resetSheet(product) {
    const sheet = document.getElementById(product);
    sheet.style.order = "0";
    sheet.classList.remove("recommended");
}

function findMySoap() {
    // 1. Read the three answers
    const skin = document.getElementById("skinType").value;
    const scent = document.getElementById("scent").value;
    const priority = document.getElementById("priority").value;

    // 2. Check that the three questions were answered
    if (skin === "" || scent === "" || priority === "") {
        showError("quizResult", "Please answer the three questions.");
        return false;
    }

    // 3. Apply our rules, from the most important to the least important
    let soap;
    let anchor;
    let reason;
    if (priority === "exfoliate") {
        soap = "Coffee Soap";
        anchor = "coffee";
        reason = "its upcycled coffee grounds gently exfoliate the skin.";
    } else if (skin === "sensitive") {
        soap = "Aloe Vera Soap";
        anchor = "aloe";
        reason = "aloe vera is soothing and the soap has no added essential oil.";
    } else if (skin === "dry") {
        soap = "Olive Oil Soap";
        anchor = "olive";
        reason = "olive oil is rich and nourishing for dry skin.";
    } else if (scent === "floral") {
        soap = "Rose Soap";
        anchor = "rose";
        reason = "you like floral scents, and it is made in Grasse, the French capital of perfume.";
    } else if (scent === "herbal") {
        soap = "Lavender Soap";
        anchor = "lavender";
        reason = "you like herbal scents, and it is made by a lavender farm in Provence.";
    } else if (priority === "local") {
        soap = "Coffee Soap";
        anchor = "coffee";
        reason = "it is made in Lyon with coffee grounds from Lyon's cafés: our shortest supply chain.";
    } else if (skin === "oily") {
        soap = "Matcha Soap";
        anchor = "matcha";
        reason = "green tea is traditionally used for oily skin.";
    } else if (priority === "gentle") {
        soap = "Aloe Vera Soap";
        anchor = "aloe";
        reason = "it is our gentlest soap, with no added fragrance.";
    } else {
        soap = "Coffee Soap";
        anchor = "coffee";
        reason = "it is our signature soap and suits every skin type.";
    }

    // 4. Move the recommended soap to the top of the product sheets.
    //    The sheets are in a flex container (style.css, section 6): the sheet with
    //    the smallest "order" is shown first. Source: https://www.w3schools.com/cssref/css3_pr_order.asp
    //    First, every sheet goes back to its normal place (useful if the quiz is answered twice).
    resetSheet("coffee");
    resetSheet("aloe");
    resetSheet("rose");
    resetSheet("lavender");
    resetSheet("olive");
    resetSheet("matcha");
    const sheet = document.getElementById(anchor);
    sheet.style.order = "-1";
    sheet.classList.add("recommended");

    // 5. Show the recommendation with a link to the product sheet
    showSuccess("quizResult", "We recommend the <strong>" + soap + "</strong>: " + reason +
        " It is now the first sheet below. <a href=\"#" + anchor + "\">See its product sheet</a>");
    return false;
}


/* =====================================================================
   6. REGISTRATION AND PAYMENT - regpay.html
   ===================================================================== */

// "Create my account" button
function registerCustomer() {
    // 1. Read the form (variables)
    const firstName = document.getElementById("firstName").value.trim();
    const lastName = document.getElementById("lastName").value.trim();
    const email = document.getElementById("regEmail").value.trim();
    const password = document.getElementById("regPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    // .checked is true when a checkbox is ticked, false when it is not
    // Source: https://www.w3schools.com/jsref/prop_checkbox_checked.asp
    const consent = document.getElementById("consent").checked;
    const newsletter = document.getElementById("newsletter").checked;

    // 2. Check every rule with if / else if / else and operators (===, <, !==, ||)
    // .includes("@") is true when the text contains "@"
    // Source: https://www.w3schools.com/jsref/jsref_includes.asp
    if (firstName === "" || lastName === "" || email === "" || password === "") {
        showError("registerResult", "Please fill in every field marked with *.");
    } else if (email.includes("@") === false || email.includes(".") === false) {
        showError("registerResult", "Please enter a valid email address, for example name@example.com.");
    } else if (password.length < 8) {
        showError("registerResult", "Your password must have at least 8 characters.");
    } else if (password !== confirmPassword) {
        showError("registerResult", "The two passwords are different. Please type them again.");
    } else if (consent === false) {
        showError("registerResult", "Please accept the privacy notice so that we can create your account.");
    } else {
        // 3. Everything is correct: build the thank-you message with "+"
        let message = "Thank you for registering, " + firstName + "! Your EcoBrand account has been created.";
        if (newsletter === true) {
            message = message + " You will also receive our monthly #EcoB newsletter.";
        }
        showSuccess("registerResult", message);
    }
    return false;
}

// Calculates the order total and shows the details in the "Your order" box.
// Called when regpay.html opens, by the "Update total" button and by payNow().
function showOrderSummary() {
    // 1. Read the cart and the options chosen by the customer
    const subtotal = getCartSubtotal();
    const delivery = document.getElementById("delivery").value;
    // .toUpperCase() writes the code in capital letters, so "ecob10" also works
    const promoCode = document.getElementById("promoCode").value.trim().toUpperCase();

    // 2. Delivery price with if / else if / else
    let deliveryCost;
    if (delivery === "bike") {
        deliveryCost = 2.90;           // cargo bike, Lyon only
    } else if (delivery === "relay") {
        deliveryCost = 3.90;           // parcel relay point
    } else {
        deliveryCost = 5.90;           // home delivery by post
    }

    // Free delivery for orders of €40 or more (and nothing to deliver if the cart is empty)
    if (subtotal === 0 || subtotal >= 40) {
        deliveryCost = 0;
    }

    // 3. Discount code: 10% off with ECOB10
    let discount = 0;
    if (promoCode === "ECOB10") {
        discount = subtotal * 0.10;
        document.getElementById("promoNote").innerHTML = "Code ECOB10 applied: 10% off your soaps.";
    } else if (promoCode !== "") {
        document.getElementById("promoNote").innerHTML = "This code is not valid.";
    } else {
        document.getElementById("promoNote").innerHTML = "";
    }

    // 4. Total, and the French VAT (20%) already included in our prices
    const total = subtotal - discount + deliveryCost;
    const vat = total / 1.2 * 0.2;

    // 5. Show every line of the order
    document.getElementById("orderItems").innerHTML = getItemCount();
    document.getElementById("orderSubtotal").innerHTML = "€" + subtotal.toFixed(2);
    document.getElementById("orderDelivery").innerHTML = "€" + deliveryCost.toFixed(2);
    document.getElementById("orderDiscount").innerHTML = "- €" + discount.toFixed(2);
    document.getElementById("orderTotal").innerHTML = "€" + total.toFixed(2);
    document.getElementById("orderVat").innerHTML = "€" + vat.toFixed(2);

    // 6. Give the total back to the function that called this one (payNow)
    return total;
}

// "Pay now" button
function payNow() {
    // 1. Read the payment form
    const address = document.getElementById("address").value.trim();
    const postcode = document.getElementById("postcode").value.trim();
    const city = document.getElementById("city").value.trim();
    const cardName = document.getElementById("cardName").value.trim();
    const cardNumber = document.getElementById("cardNumber").value.trim();
    const expiryMonth = document.getElementById("expiryMonth").value;
    const expiryYear = document.getElementById("expiryYear").value;
    const cvc = document.getElementById("cvc").value.trim();
    const total = showOrderSummary();

    // 2. Check the order and the card with if / else if / else
    if (getItemCount() === 0) {
        showError("payResult", "Your cart is empty. <a href=\"products.html\">Choose a soap first</a>.");
    } else if (address === "" || postcode === "" || city === "") {
        showError("payResult", "Please enter your full delivery address.");
    } else if (cardName === "") {
        showError("payResult", "Please enter the name written on the card.");
    } else if (cardNumber.length !== 16 || isNaN(Number(cardNumber))) {
        showError("payResult", "The card number must have exactly 16 digits, without spaces.");
    } else if (expiryMonth === "" || expiryYear === "") {
        showError("payResult", "Please choose the expiry month and year.");
    } else if (cvc.length !== 3 || isNaN(Number(cvc))) {
        showError("payResult", "The security code (CVC) must have 3 digits.");
    } else {
        // 3. Payment "accepted" (demo only: nothing is sent and nothing is saved)
        showSuccess("payResult", "Thank you for your order! Your payment of €" + total.toFixed(2) +
            " has been accepted. Your soaps will be wrapped in recycled paper and sent within 2 working days." +
            " (Demo: no money was taken and your card details were not saved.)");

        // 4. Empty the cart and refresh the order box
        emptyCart();
        showOrderSummary();
    }
    return false;
}


/* =====================================================================
   7. FAQ PAGE - faq.html (questions, EcoBot and feedback form)
   ===================================================================== */

// Shows or hides the answer of a question, for example toggleAnswer('answer1')
function toggleAnswer(answerId) {
    document.getElementById(answerId).classList.toggle("hidden");
}

// EcoBot: a rule-based assistant (an "expert system", Session 8), not a generative AI.
// It looks for key words in the question and chooses a prepared answer.
// Nothing is sent or saved: the question stays in the browser.
function askEcoBot() {
    // 1. Read the question and write it in lower case (.toLowerCase()),
    //    so that "Vegan" and "vegan" are treated the same way.
    // Source: https://www.w3schools.com/jsref/jsref_tolowercase.asp
    const question = document.getElementById("botQuestion").value.trim().toLowerCase();
    let answer;

    // 2. Look for key words with if / else if / else
    if (question === "") {
        answer = "Please type a question first, for example \"Are your soaps vegan?\"";
    } else if (question.includes("deliver") || question.includes(" ship") || question.includes("shipping") || question.includes("parcel") || question.includes("receive")) {
        answer = "We send orders within 2 working days, in France only. In Lyon, you can choose a cargo bike; elsewhere, orders travel by post or to a relay point. Delivery is free from €40. <a href=\"#q-delivery\">Read the full answer</a>";
    } else if (question.includes("vegan") || question.includes("animal")) {
        answer = "Yes: all six soaps are vegan. Our makers use plant oils only, no animal fat and no beeswax, and they never test on animals. <a href=\"#q-vegan\">Read the full answer</a>";
    } else if (question.includes("smell") || question.includes("coffee") || question.includes("grounds")) {
        answer = "Our coffee grounds are collected from partner cafés in Lyon, dried and used to gently exfoliate. The Coffee Soap has a light coffee scent; the other soaps do not smell of coffee. <a href=\"#q-grounds\">Read the full answer</a>";
    } else if (question.includes("carbon") || question.includes("co2") || question.includes("footprint") || question.includes("calculat")) {
        answer = "Our calculator multiplies the weight of your soaps by the distance and by an emission factor for the transport mode. It only counts transport, and we say so clearly. <a href=\"products.html#calculator\">Try the calculator</a>";
    } else if (question.includes("plastic") || question.includes("packag") || question.includes("wrap")) {
        answer = "There is no plastic in our packaging: each soap is wrapped in recycled paper and sent in a reused or recycled cardboard box. <a href=\"#q-packaging\">Read the full answer</a>";
    } else if (question.includes("return") || question.includes("refund") || question.includes("broken") || question.includes("damaged")) {
        answer = "You can return an unused soap within 14 days. If a soap arrives damaged, send us a photo and we will refund or replace it. <a href=\"#q-return\">Read the full answer</a>";
    } else if (question.includes("maker") || question.includes("makes") || question.includes("made") || question.includes("produc") || question.includes("artisan") || question.includes("workshop")) {
        answer = "Six small, independent soap makers make our soaps: the Coffee Soap in Lyon, the Aloe Vera and Olive Oil Soaps in the Drôme (Die and Nyons), the Lavender Soap in Valensole, the Matcha Soap in Marseille and the Rose Soap in Grasse. EcoBrand does not make soap: we check their data, sell their soaps and deliver them to you. <a href=\"#q-makers\">Read the full answer</a>";
    } else if (question.includes("ingredient") || question.includes("organic") || question.includes("certif")) {
        answer = "Every product sheet lists all the ingredients (INCI list) and says which ones are certified organic. The sunflower oil, the lavender and the matcha are; the aloe vera juice and the olive oils are not yet. <a href=\"#q-organic\">Read the full answer</a>";
    } else if (question.includes("partner") || question.includes("café") || question.includes("cafe") || question.includes("supplier") || question.includes("farm")) {
        answer = "Soap makers, cafés, farms, shops and couriers can join our platform. <a href=\"partners.html\">See how to become a partner</a>";
    } else if (question.includes("skin") || question.includes("allerg") || question.includes("sensitive")) {
        answer = "Every product sheet lists all the ingredients (INCI list). For sensitive skin, we suggest the Aloe Vera Soap. <a href=\"product.html\">Take our 3-question quiz</a>";
    } else if (question.includes("data") || question.includes("privacy") || question.includes("password") || question.includes("cookie")) {
        answer = "We collect as little data as possible, we use no tracking cookies, and you can ask us to delete your data at any time. <a href=\"privacy.html\">Read our privacy page</a>";
    } else if (question.includes("pay") || question.includes("price") || question.includes("discount") || question.includes("code")) {
        answer = "Our soaps cost between €7.50 and €9.90, French VAT included. Use the code ECOB10 for 10% off your order. <a href=\"regpay.html\">Go to payment</a>";
    } else if (question.includes("robot") || question.includes("artificial") || question.includes("who are you") || question.includes("are you a ")) {
        answer = "I am EcoBot, a simple program with rules written by the EcoBrand team. I am not a human and not a generative AI: I can only answer the questions I was prepared for. <a href=\"ethics.html\">Why we made this choice</a>";
    } else if (question.includes("human") || question.includes("contact") || question.includes("person") || question.includes("email")) {
        answer = "Of course! Write to us with the form at the bottom of this page, or email hello@ecobrand.fr. A member of our team answers within 2 working days. <a href=\"#feedback\">Go to the form</a>";
    } else {
        answer = "Sorry, I do not know the answer to this question yet. I am only a simple rule-based bot. A human from our team will be happy to help: <a href=\"#feedback\">use the form at the bottom of this page</a>.";
    }

    // 3. Show the answer
    document.getElementById("botReply").innerHTML = "<strong>EcoBot:</strong> " + answer;
    return false;
}

// Feedback form at the bottom of the FAQ page
function sendFeedback() {
    // 1. Read the form
    const name = document.getElementById("feedbackName").value.trim();
    const email = document.getElementById("feedbackEmail").value.trim();
    const topic = document.getElementById("feedbackTopic").value;
    const rating = Number(document.getElementById("feedbackRating").value);
    const message = document.getElementById("feedbackMessage").value.trim();

    // 2. Check the form
    if (name === "" || email === "" || topic === "" || message === "") {
        showError("feedbackResult", "Please fill in every field marked with *.");
    } else if (email.includes("@") === false) {
        showError("feedbackResult", "Please enter a valid email address so that we can answer you.");
    } else if (message.length < 10) {
        showError("feedbackResult", "Your message is very short. Could you tell us a little more?");
    } else {
        // 3. Thank the customer; a low rating gets a personal follow-up
        let reply = "Thank you, " + name + "! Your message has been sent to our team. We answer within 2 working days.";
        if (rating > 0 && rating <= 2) {
            reply = reply + " We are sorry that your experience was disappointing: Macéo will read your message personally.";
        } else if (rating >= 4) {
            reply = reply + " We are happy that you enjoy EcoBrand!";
        }
        showSuccess("feedbackResult", reply);
    }
    return false;
}


/* =====================================================================
   8. HOME PAGE - index.html (newsletter)
   ===================================================================== */

function subscribeNewsletter() {
    const email = document.getElementById("newsletterEmail").value.trim();

    if (email === "") {
        showError("newsletterResult", "Please enter your email address.");
    } else if (email.includes("@") === false || email.includes(".") === false) {
        showError("newsletterResult", "This email address does not look right. Please check it.");
    } else {
        showSuccess("newsletterResult", "Thank you! You are now subscribed to the #EcoB newsletter: one email a month, and you can unsubscribe in one click.");
    }
    return false;
}


/* =====================================================================
   9. PARTNERS PAGE - partners.html ("Become a partner" form)
   ===================================================================== */

function joinPartner() {
    // 1. Read the form
    const partnerType = document.getElementById("partnerType").value;
    const businessName = document.getElementById("businessName").value.trim();
    const email = document.getElementById("partnerEmail").value.trim();
    const groundsKg = Number(document.getElementById("groundsKg").value);

    // 2. Check the form
    if (partnerType === "" || businessName === "" || email === "") {
        showError("partnerResult", "Please fill in every field marked with *.");
    } else if (email.includes("@") === false) {
        showError("partnerResult", "Please enter a valid email address.");
    } else if (partnerType === "cafe") {
        // 3. For a café: estimate what its coffee grounds can become
        if (isNaN(groundsKg) || groundsKg <= 0) {
            showError("partnerResult", "Please tell us how many kg of used coffee grounds you have each week.");
        } else {
            // One Coffee Soap uses 10 g of grounds, and a month has about 4 weeks
            const soapsPerMonth = groundsKg * 1000 * 4 / 10;
            const kgPerYear = groundsKg * 52;
            showSuccess("partnerResult", "Thank you, " + businessName + "! Your " + groundsKg +
                " kg of coffee grounds per week would keep " + kgPerYear.toFixed(0) +
                " kg out of the bin every year. That is enough for about " + soapsPerMonth.toFixed(0) +
                " Coffee Soaps a month: far more than our Lyon maker needs, so most of your grounds will feed an urban mushroom farm in Lyon." +
                " Ibrahim will contact you within 3 working days to organise the first collection.");
        }
    } else if (partnerType === "maker") {
        showSuccess("partnerResult", "Thank you, " + businessName + "! Macéo will contact you to visit your workshop and check your recipes and certifications. If your soaps join the platform, you will keep 75% of the price (before VAT) of each soap sold.");
    } else if (partnerType === "farm") {
        showSuccess("partnerResult", "Thank you, " + businessName + "! Leo will contact you to collect the data we publish about every supplier: origin, distance to Lyon, transport mode and certifications.");
    } else if (partnerType === "shop") {
        showSuccess("partnerResult", "Thank you, " + businessName + "! We will send you our wholesale prices: plastic-free stock and returnable boxes.");
    } else {
        showSuccess("partnerResult", "Thank you, " + businessName + "! We will contact you about our cargo-bike delivery rounds in Lyon.");
    }
    return false;
}


/* =====================================================================
   10. IMPACT PAGE - impact.html (plastic packaging calculator)
   ===================================================================== */

function calculatePackaging() {
    // 1. Read the number of liquid soap bottles used in a year
    const bottles = Number(document.getElementById("bottlesPerYear").value);

    // 2. Validate
    if (isNaN(bottles) || bottles <= 0 || bottles % 1 !== 0) {
        showError("packagingResult", "Please enter a whole number of bottles above 0.");
        return false;
    }

    // 3. Our assumptions (EcoBrand estimates, shown on the page):
    //    one 300 ml pump bottle = about 25 g of plastic,
    //    one of our soaps replaces about one bottle and is wrapped in 6 g of recycled paper.
    const plasticPerBottle = 25;
    const paperPerSoap = 6;
    const plasticSaved = bottles * plasticPerBottle;
    const paperUsed = bottles * paperPerSoap;

    // 4. Show the result
    let message = "By switching to " + bottles + " EcoBrand soaps, you would avoid about " + plasticSaved +
        " g of plastic per year, and use " + paperUsed + " g of recycled paper instead.";
    if (plasticSaved >= 1000) {
        message = message + " That is more than " + (plasticSaved / 1000).toFixed(1) + " kg of plastic!";
    }
    showSuccess("packagingResult", message);
    return false;
}


/* =====================================================================
   11. LOGIN PAGE - login.html
   ===================================================================== */

function loginUser() {
    // 1. Read the form
    const role = document.getElementById("role").value;
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    // 2. Choose the message with if / else if / else
    if (username === "" || password === "") {
        showError("loginResult", "Please complete all fields.");
    } else if (role === "employee") {
        showSuccess("loginResult", "Employee demo login successful. <a href=\"employee.html\">Open the dashboard</a>");
    } else {
        showSuccess("loginResult", "Customer demo login successful. <a href=\"products.html\">Start shopping</a>");
    }
    return false;
}


/* =====================================================================
   12. EMPLOYEE DASHBOARD - employee.html
   ===================================================================== */

// Stock value = price x quantity
function calculateStock() {
    const price = Number(document.getElementById("stockPrice").value);
    const quantity = Number(document.getElementById("stockQuantity").value);

    if (isNaN(price) || isNaN(quantity) || price <= 0 || quantity < 0 || quantity % 1 !== 0) {
        showError("stockResult", "Please enter a price above 0 and a whole quantity.");
    } else {
        const total = price * quantity;
        showSuccess("stockResult", "Total stock value: €" + total.toFixed(2));
    }
    return false;
}

// Restock decision: a "structured decision" taken from operational data (Session 5)
function checkRestock() {
    const product = document.getElementById("restockProduct").value;
    const stock = Number(document.getElementById("restockStock").value);
    const minimumStock = 40;          // below this number of soaps we must order more from the maker
    const targetStock = 150;          // number of soaps we want after a delivery from the maker

    if (product === "" || isNaN(stock) || stock < 0) {
        showError("restockResult", "Please choose a soap and enter the current stock.");
    } else if (stock < minimumStock) {
        const toOrder = targetStock - stock;
        let message = "Restock needed: only " + stock + " " + product + " left. Order " + toOrder + " soaps from the maker.";
        // The Coffee Soap also needs coffee grounds from our partner cafés (10 g per soap)
        if (product === "Coffee Soaps") {
            message = message + " Also bring about " + (toOrder * 10 / 1000).toFixed(1) + " kg of coffee grounds to our Lyon maker.";
        }
        showError("restockResult", message);
    } else if (stock < minimumStock * 2) {
        showSuccess("restockResult", "Stock is fine for now (" + stock + " soaps), but plan the next order to the maker soon.");
    } else {
        showSuccess("restockResult", "Stock is healthy: " + stock + " soaps. No action needed.");
    }
    return false;
}


/* =====================================================================
   START: this line runs startPage() once, when the page has loaded.
   ===================================================================== */
startPage();
