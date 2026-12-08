document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("header-container");
  
  if (container) {
    // Ajusta la ruta relativa hacia donde guardaste tu header.html
    fetch("../../html/componentes/header.html")
      .then((response) => {
        if (!response.ok) {
          throw new Error("No se pudo cargar el header");
        }
        return response.text();
      })
      .then((html) => {
        container.innerHTML = html;
      })
      .catch((error) => {
        console.error("Error al cargar el header:", error);
      });
  }
});