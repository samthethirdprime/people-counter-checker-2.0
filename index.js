//Dom elements
let mainEl = document.getElementById("county")
let addEl = document.getElementById("increment")
let savedEl = document.getElementById("saved")
let listEl = document.getElementById("sav")

let count = 0

addEl.addEventListener("click", function () {
    count++
    mainEl.textContent = count
})

savedEl.addEventListener("click", function () {
    let countStr = count + ""
    listEl.textContent += countStr + " - "
    mainEl.textContent = 0
    count = 0
})
