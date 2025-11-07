const fecha = new Date();


const day = document.getElementById("dia")
const mont2 = document.getElementById("mes")
const year = document.getElementById("año")

day.textContent = "Dia " + fecha.getDate()
mont2.textContent = "Mes " + (fecha.getMonth() + 1)
year.textContent = "Año " + fecha.getFullYear()


console.log(fecha)