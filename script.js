(function () {
    emailjs.init("Na3fPqSD2VI0RlwPW");
})();

items = {}
let total = 0
function toggleItemById(id, e, amount) {

    e.preventDefault();

    const el = document.getElementById(id);

    const textEl = el.querySelector(".opt_text");
    const iconEl = el.querySelector("ion-icon");

    const isRemove = el.classList.contains("for_red");

    if (!isRemove) {

        el.classList.remove("for_div");
        el.classList.add("for_red");

        textEl.textContent = "Remove items";
        iconEl.setAttribute("name", "remove-circle-outline");
        total += amount
        if (id == 'Dry_Cleaning') {
            items["Dry cleaning"] = 200.00;
        }
        else if (id == 'Wash_fould') {
            items["Wash & Fold"] = 100.00;
        }
        else if (id == 'iron') {
            items["Ironing"] = 30.00;
        }
        else if (id == 'stain_removal') {
            items["Stain Removel"] = 500.00;
        }
        else if (id == 'leather') {
            items["Leather & Sueded Cleaning"] = 999.00;
        }
        else if (id == 'wedding_dress') {
            items["Weadding Dress Cleaning"] = 2800.00;
        }
        else {
            console.log("you click somthing wrong");
        }


    } else {

        el.classList.remove("for_red");
        el.classList.add("for_div");

        textEl.textContent = "Add Items";
        iconEl.setAttribute("name", "add-circle-outline");
        total -= amount
        if (id == 'Dry_Cleaning') {
            delete items["Dry cleaning"];
        }
        else if (id == 'Wash_fould') {
            delete items["Wash & Fold"];
        }
        else if (id == 'iron') {
            delete items["Ironing"];
        }
        else if (id == 'stain_removal') {
            delete items["Stain Removel"];
        }
        else if (id == 'leather') {
            delete items["Leather & Sueded Cleaning"];
        }
        else if (id == 'wedding_dress') {
            delete items["Weadding Dress Cleaning"];
        }
        else {
            console.log("you click somthing wrong");
        }

    }
    let itemsid = document.getElementById("itemsList");
    let tot_id = document.getElementById("totalAmount");
    tot_id.innerHTML = "₹" + total + ".00";
    console.log(items);
    let num = 1
    itemsid.innerHTML = ""
    for (let key in items) {
        itemsid.innerHTML += `<div class="itemsin"><div class="s_no">${num}</div><div class="service_name">${key}</div><div class="price">${items[key]}</div></div>`
        num++
    }
    if (num == 1) {
        itemsid.innerHTML += `                    <div class="list_empty">
                        <ion-icon name="information-circle-outline" class="centern"></ion-icon><br>
                        <p class="lite_big">No Items Added</p><br>
                        <p class="small_p">Add items to the cart from the services bar</p>
                    </div>`
    }
    const ok = document.getElementById("bookSuccess");
    if (ok) ok.style.display = "none";
    updateBookingUI();


}
function cartIsEmpty() {
    return Object.keys(items).length === 0;
}
function updateBookingUI() {

    const err = document.getElementById("bookError");
    const btn = document.getElementById("bookBtn");

    if (Object.keys(items).length === 0) {
        btn.classList.add("disabled");
        err.style.display = "none";
    } else {
        btn.classList.remove("disabled");
        err.style.display = "none";
    }
}

function checkBeforeBooking() {

    const err = document.getElementById("bookError");
    const btn = document.getElementById("bookBtn");

    if (cartIsEmpty()) {
        err.style.display = "block";
        btn.classList.add("disabled");
    } else {
        err.style.display = "none";
        btn.classList.remove("disabled");
    }
}
function showBookingWarningIfEmpty() {

    if (Object.keys(items).length === 0) {
        document.getElementById("bookError").style.display = "block";
        return true;
    }

    return false;
}
function bookNow(e) {

    e.preventDefault();

    const err = document.getElementById("bookError");
    const ok = document.getElementById("bookThankYou");

    // cart empty
    if (Object.keys(items).length === 0) {
        err.style.display = "block";
        ok.style.display = "none";
        return;
    }

    const name = document.querySelector(".book_name").value.trim();
    const email = document.querySelector('input[type="email"]').value.trim();
    const phone = document.querySelector('input[type="number"]').value.trim();

    if (name === "" || email === "" || phone === "") {
        ok.style.display = "none";
        return;
    }

    err.style.display = "none";

    emailjs.send(
        "service_z9x2mgf",
        "template_xurlemd",
        {
            user_name: name,
            user_email: email,
            user_phone: phone,
            services: Object.keys(items).join(", "),
            total_amount: total
        }
    ).then(function () {

        document.getElementById("bookSuccess").style.display = "block";

        items = {};
        total = 0;
        const nameEl = document.querySelector(".book_name");
        const emailEl = document.querySelector('input[type="email"]');
        const phoneEl = document.querySelector('input[type="number"]');

        if (nameEl) nameEl.value = "";
        if (emailEl) emailEl.value = "";
        if (phoneEl) phoneEl.value = "";


        const itemsid = document.getElementById("itemsList");
        itemsid.innerHTML = `
        <div class="list_empty">
            <ion-icon name="information-circle-outline" class="centern"></ion-icon><br>
            <p class="lite_big">No Items Added</p><br>
            <p class="small_p">Add items to the cart from the services bar</p>
        </div>
    `;

        document.getElementById("totalAmount").textContent = "₹ 0";

        document.querySelectorAll(".for_red").forEach(btn => {
            btn.classList.remove("for_red");
            btn.classList.add("for_div");

            btn.querySelector(".opt_text").textContent = "Add Items";
            btn.querySelector("ion-icon")
                .setAttribute("name", "add-circle-outline");
        });

        updateBookingUI();

    });


}



