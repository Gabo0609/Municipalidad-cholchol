document.addEventListener("DOMContentLoaded", () => {
  console.log("Página lista ");

  const form = document.getElementById("contactForm");
  const nombre = document.getElementById("nombre");
  const email = document.getElementById("email");
  const mensaje = document.getElementById("mensaje");


  function validarNombre() {
    if (nombre.value.trim().length < 3) {
      nombre.classList.add("is-invalid");
      return "El nombre debe tener al menos 3 caracteres.";
    } else {
      nombre.classList.remove("is-invalid");
      return "";
    }
  }

 
  function validarEmail() {
    const patron = /^[a-zA-Z0-9._%+-]+@(gmail|hotmail|outlook|yahoo)\.(com|cl)$/;
    if (!patron.test(email.value.trim())) {
      email.classList.add("is-invalid");
      return "Ingrese un correo válido (Gmail, Hotmail, Outlook o Yahoo).";
    } else {
      email.classList.remove("is-invalid");
      return "";
    }
  }

  
  function validarMensaje() {
    if (mensaje.value.trim() === "") {
      mensaje.classList.add("is-invalid");
      return "El mensaje no puede estar vacío.";
    } else {
      mensaje.classList.remove("is-invalid");
      return "";
    }
  }

 
  nombre.addEventListener("input", validarNombre);
  email.addEventListener("input", validarEmail);
  mensaje.addEventListener("input", validarMensaje);

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const errores = [];
    const errorNombre = validarNombre();
    const errorEmail = validarEmail();
    const errorMensaje = validarMensaje();

    if (errorNombre) errores.push(errorNombre);
    if (errorEmail) errores.push(errorEmail);
    if (errorMensaje) errores.push(errorMensaje);

    if (errores.length === 0) {
      alert("Formulario enviado correctamente");
      form.reset();
    } else {
      alert(errores.join("\n")); 
    }
  });

  document.querySelectorAll(".btn-tramite").forEach(btn => {
    btn.addEventListener("click", () => {
      alert("🔗 Próximamente disponible este trámite en línea");
    });
  });

 
  const btnArriba = document.getElementById("btn-arriba");
  

  window.addEventListener("scroll", () => {
    if (document.documentElement.scrollTop > 200) {
      btnArriba.style.display = "block";
    } else {
      btnArriba.style.display = "none";
    }
  });

  btnArriba.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});