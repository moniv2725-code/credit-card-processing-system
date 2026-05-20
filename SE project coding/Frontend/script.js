function processPayment() {

    const data = {
        card_name: document.getElementById("card_name").value,
        card_number: document.getElementById("card_number").value,
        expiry: document.getElementById("expiry").value,
        cvv: document.getElementById("cvv").value,
        amount: document.getElementById("amount").value
    };

    fetch("http://127.0.0.1:5000/process_payment", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    })
    .then(res => res.json())
    .then(data => {
        if (data.success) {
            alert("Payment Successful ✅");
        } else {
            alert("Error: " + data.message);
        }
    })
    .catch(error => {
        alert("Server not connected ❌");
        console.error(error);
    });
}

document.getElementById("registerForm")?.addEventListener("submit", async function(e) {
    e.preventDefault();

    let data = {
        username: document.getElementById("username").value,
        email: document.getElementById("email").value,
        password: document.getElementById("password").value
    };

    let response = await fetch("http://127.0.0.1:5000/register", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });

    let result = await response.json();
    alert(result.message);
});

document.getElementById("loginForm")?.addEventListener("submit", async function(e) {
    e.preventDefault();

    let data = {
        username: document.getElementById("username").value,
        password: document.getElementById("password").value
    };

    let response = await fetch("http://127.0.0.1:5000/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });

    let result = await response.json();
    alert(result.message);

    if (result.success) {
        window.location.href = "payment.html";
    }
});