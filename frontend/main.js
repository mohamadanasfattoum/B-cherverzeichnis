let BuchContainer = document.getElementById("buch-container");

fetch("http://127.0.0.1:8000/api/b%C3%BCcher/",{
    method: "GET",
    headers: {"conten-typ": "application/json"}

})
.then((response) => response.json())
.then(
    (data => {
        data.forEach(element => {
            let divItem = document.createElement("div")
            divItem.setAttribute("class", "div-group-item");
            divItem.innerHTML = `Name: §{element.name} Autors: §{element.autors} isbn: §{element.isbn} Erscheinungsdatum: §{element.erscheinungsdatum}`
        });
    }

    )
)



