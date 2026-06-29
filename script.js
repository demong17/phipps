if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // CAPTURA DE DATOS PARA NETLIFY
    const myForm = e.target;
    const formData = new FormData(myForm);
    
    // Aquí puedes recolectar manualmente los campos adicionales que no son inputs nativos (como tus divs seleccionables de presupuesto)
    // Ejemplo: formData.append("budget", document.querySelector('.budget-opt.sel')?.textContent || "No especificado");

    fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(formData).toString(),
    })
    .then(() => {
      // Una vez enviado con éxito a Netlify, mostramos el mensaje visual
      const step3 = document.getElementById('step3');
      if (step3) {
        step3.innerHTML = '<div style="text-align:center;padding:60px 0;"><div style="font-size:48px;margin-bottom:16px;">✓</div><h3 style="margin-bottom:12px;">Thank You!</h3><p>We\'ve received your inquiry and will be in touch within one business day.</p></div>';
        const pills = document.querySelectorAll('.step-pill');
        pills.forEach(p => p.classList.add('done'));
      }
    })
    .catch((error) => alert("Error enviando el formulario: " + error));
  });
}