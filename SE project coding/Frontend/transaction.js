window.onload = function () {

    fetch("http://127.0.0.1:5000/transactions")
        .then(res => res.json())
        .then(data => {

            const table = document.getElementById("transactionTable").getElementsByTagName('tbody')[0];

            data.forEach(item => {

                let row = table.insertRow();

                row.insertCell(0).innerHTML = item.id;
                row.insertCell(1).innerHTML = item.card_name;
                row.insertCell(2).innerHTML = item.card_number;
                row.insertCell(3).innerHTML = item.expiry;
                row.insertCell(4).innerHTML = item.cvv;
                row.insertCell(5).innerHTML = item.amount;

            });

        })
        .catch(error => {
            console.error("Error:", error);
            alert("Failed to load transactions ❌");
        });

};