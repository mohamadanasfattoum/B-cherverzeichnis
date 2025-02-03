let BuchContainer = document.getElementById("buch-container");

fetch("http://127.0.0.1:8000/api/books/", {
    method: "GET",
    headers: {"Content-Type": "application/json",}, 

})
.then((response) => response.json())
.then(
    (data => {
        data.forEach(element => {
            let buchItem = document.createElement("div")
            buchItem.setAttribute("class", "buch-item");
            buchItem.innerHTML = `
            <h2> Name: ${element.name} </h2>
            Autors: ${element.autors}
            Isbn: ${element.isbn}
            Erscheinungsdatum: ${element.erscheinungsdatum}`

            BuchContainer.appendChild(buchItem);
        });
        
    }

    )
)



