let btnaj = document.querySelector("#btnajout")
btnaj.addEventListener("click", function() {
    let input = document.querySelector("#Input")
    let tache = input.value

    if (tache == "") {
        alert("Tu n'as pas le droit d'ajouter une tâche vide !")
        return
    }

    let table = document.querySelector("#tacheList")
    let tr = document.createElement("tr")
    table.append(tr)

    let td1 = document.createElement("td")
    let span = document.createElement("span")
    span.textContent = tache
    td1.append(span)

    let td2 = document.createElement("td")

    let btncom = document.createElement("button")
    btncom.className = "btn1"
    btncom.textContent = "✔"
    btncom.addEventListener("click", function() {
        completeTache(tr)
    })

    let btndel = document.createElement("button")
    btndel.className = "btn2"
    btndel.textContent = "❌"
    btndel.addEventListener("click", function() {
        deleteTache(tr)
    })

    td2.append(btncom, btndel)
    tr.append(td1, td2)
    input.value = ""
})

function completeTache(tr) {
    let span = tr.querySelector("span")
    span.classList.toggle("completed")
    if(span.classList.contains("completed")){
        span.style.textDecoration='line-through'
        span.style.color='grey'
    }
}

function deleteTache(row) {
    if (confirm("Voulez-vous supprimer cette tâche ?")) {
        row.remove()
    }
}