const year = document.getElementById("year");
const form = document.getElementById("form");
const msg = document.getElementById("msg");
const galleryImage = document.getElementById("galleryImage");
const galleryTitle = document.getElementById("galleryTitle");
const galleryButtons = document.querySelectorAll(".gallery-item");

if (year) {
	year.textContent = new Date().getFullYear();
}

if (typeof AOS !== "undefined") {
	AOS.init({
		duration: 700,
		once: true,
		offset: 80
	});
}

if (galleryButtons.length && galleryImage && galleryTitle) {
	galleryButtons.forEach((button) => {
		button.addEventListener("click", () => {
			const imageSrc = button.dataset.img;
			const title = button.dataset.title || "Imagen de galeria";
			galleryImage.src = imageSrc;
			galleryImage.alt = title;
			galleryTitle.textContent = title;
		});
	});
}

if (form && msg) {
	form.addEventListener("submit", (e) => {
		e.preventDefault();

		const nombre = document.getElementById("nombre")?.value.trim() || "";
		const correo = document.getElementById("correo")?.value.trim() || "";
		const mensaje = document.getElementById("mensaje")?.value.trim() || "";
		const correoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);

		if (!nombre || !correo || !mensaje) {
			msg.textContent = "Completa todos los campos del formulario.";
			msg.className = "mt-3 mb-0 bad";
			return;
		}

		if (!correoValido) {
			msg.textContent = "Ingresa un correo electronico valido.";
			msg.className = "mt-3 mb-0 bad";
			return;
		}

		msg.textContent = "Mensaje enviado correctamente. Te contactaremos pronto.";
		msg.className = "mt-3 mb-0 ok";
		form.reset();
	});
}
