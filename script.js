document.addEventListener("DOMContentLoaded", () => {
  let currentPage = 1;
  const totalPages = 5;

  const form = document.getElementById("multiForm");
  const resumen = document.getElementById("resumen");

  // Estructura de datos (JSON simulado)
  let registro = {
    persona: {},
    familiares: [],
    condiciones: [],
    internamientos: []
  };

  // Navegación
  const showPage = (n) => {
    document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
    document.getElementById(`page${n}`).classList.add("active");

    document.getElementById("prevBtn").style.display = n === 1 ? "none" : "inline";
    document.getElementById("nextBtn").style.display = n === totalPages ? "none" : "inline";
    document.getElementById("saveBtn").style.display = n === totalPages ? "inline" : "none";

    if (n === totalPages) showResumen();
  };

  document.getElementById("nextBtn").addEventListener("click", () => {
    if (currentPage < totalPages) {
      savePageData(currentPage);
      currentPage++;
      showPage(currentPage);
    }
  });

  document.getElementById("prevBtn").addEventListener("click", () => {
    if (currentPage > 1) {
      currentPage--;
      showPage(currentPage);
    }
  });

  // Página 1 - Datos personales
  function savePageData(page) {
    if (page === 1) {
      registro.persona = {
        nombre: document.getElementById("nombre").value,
        edad: document.getElementById("edad").value,
        direccion: document.getElementById("direccion").value
      };
    }
  }

  // Página 2 - Familiares
  document.getElementById("add-familiar").addEventListener("click", () => {
    const nombre = document.getElementById("fam-nombre").value.trim();
    const parentesco = document.getElementById("fam-parentesco").value.trim();
    const edad = document.getElementById("fam-edad").value.trim();

    if (nombre && parentesco && edad) {
      registro.familiares.push({ nombre, parentesco, edad });
      renderFamiliares();
      document.getElementById("fam-nombre").value = "";
      document.getElementById("fam-parentesco").value = "";
      document.getElementById("fam-edad").value = "";
    }
  });

  function renderFamiliares() {
    const list = document.getElementById("familiares-list");
    list.innerHTML = registro.familiares.map(f => `<div>👪 ${f.nombre} - ${f.parentesco} (${f.edad} años)</div>`).join("");
  }

  // Página 3 - Condiciones
  document.getElementById("add-condicion").addEventListener("click", () => {
    const enfermedad = document.getElementById("cond-enfermedad").value.trim();
    const tiempo = document.getElementById("cond-tiempo").value.trim();
    if (enfermedad && tiempo) {
      registro.condiciones.push({ enfermedad, tiempo });
      renderCondiciones();
      document.getElementById("cond-enfermedad").value = "";
      document.getElementById("cond-tiempo").value = "";
    }
  });

  function renderCondiciones() {
    const list = document.getElementById("condiciones-list");
    list.innerHTML = registro.condiciones.map(c => `<div>🩺 ${c.enfermedad} - ${c.tiempo}</div>`).join("");
  }

  // Página 4 - Internamientos
  document.getElementById("add-internamiento").addEventListener("click", () => {
    const fecha = document.getElementById("int-fecha").value;
    const centro = document.getElementById("int-centro").value.trim();
    const diagnostico = document.getElementById("int-diagnostico").value.trim();
    if (fecha && centro && diagnostico) {
      registro.internamientos.push({ fecha, centro, diagnostico });
      renderInternamientos();
      document.getElementById("int-fecha").value = "";
      document.getElementById("int-centro").value = "";
      document.getElementById("int-diagnostico").value = "";
    }
  });

  function renderInternamientos() {
    const list = document.getElementById("internamientos-list");
    list.innerHTML = registro.internamientos.map(i => `<div>🏥 ${i.fecha} - ${i.centro} (${i.diagnostico})</div>`).join("");
  }

  // Página 5 - Resumen
  function showResumen() {
    resumen.textContent = JSON.stringify(registro, null, 2);
  }

  // Guardar todo
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Datos grabados exitosamente");
    console.log(registro);
  });

  showPage(currentPage);
});
