document.addEventListener("DOMContentLoaded", function () {

    // REGISTRO
    const registroForm = document.getElementById("registroForm");

    registroForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const nombre = document.getElementById("nombreEst").value;
        const edad = document.getElementById("edadEst").value;
        const correo = document.getElementById("correoEst").value;

        if (nombre === "" || edad === "" || correo === "") {
            alert("Por favor complete todos los campos");
            return;
        }

        document.getElementById("mensajeRegistro").innerHTML =
            "✅ Registro exitoso. Puede iniciar la capacitación.";

        // MOSTRAR SECCIONES
        document.getElementById("videos").style.display = "block";
        document.getElementById("evaluacion").style.display = "block";
        document.getElementById("certificado").style.display = "block";

        // OCULTAR REGISTRO
        document.getElementById("registro").style.display = "none";
    });

});

// CALIFICACIÓN
function calificar() {
    let score = 0;

    for (let i = 1; i <= 20; i++) {
        let r = document.querySelector(input[name="p${i}"]:checked);
        if (r && r.value === "1") score++;
    }

    document.getElementById("nota").innerHTML =
        Resultado: ${score}/20 - ${score >= 14 ? "✅ APROBADO" : "❌ REPROBADO"};
}

// CERTIFICADO
document.addEventListener("DOMContentLoaded", function () {
    const formCert = document.getElementById("formCertificado");

    formCert.addEventListener("submit", function (e) {
        e.preventDefault();

        const nombre = document.getElementById("nombreCert").value;

        document.getElementById("certificadoBox").innerHTML = `
            <h3>🎓 CERTIFICADO DE APROBACIÓN</h3>
            <p>Se certifica que</p>
            <h2>${nombre}</h2>
            <p>ha aprobado el curso de</p>
            <strong>Soporte Técnico General</strong>
            <p>Fecha: ${new Date().toLocaleDateString()}</p>
        `;
    });
});