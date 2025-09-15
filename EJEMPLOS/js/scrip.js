

function saludar() 
{
	console.log("hola desde java")
	
}
saludar()
const texto=document.getElementById("texto")
texto.addEventListener("click", saludar);

const formulario = document.getElementById("formulario")
formulario.addEventListener("submit", function(event){
	event.preventDefault()
	const nombre=document.getElementById("Nombre").value
	const correo = document.getElementById("correo").value
	console.log(nombre)
	console.log(correo)
	const respuesta=document.getElementById("respuesta")
	respuesta.innerHTML= Nombre +""+ correo

})