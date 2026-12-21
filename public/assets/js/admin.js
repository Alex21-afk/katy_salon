if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    const appRoot = location.pathname.split('/admin')[0];
    navigator.serviceWorker.register(`${appRoot}/sw.js`).catch(() => {});
  });
}

// Reemplazan los onclick/onchange en línea, que la Content-Security-Policy bloquea.
document.querySelectorAll('[data-confirm]').forEach((button) => {
  button.addEventListener('click', (event) => {
    if (!window.confirm(button.dataset.confirm)) event.preventDefault();
  });
});

document.querySelectorAll('[data-autosubmit]').forEach((input) => {
  input.addEventListener('change', () => input.form?.submit());
});

// Avisa antes de subir un archivo más pesado de lo permitido (evita esperar la subida completa).
document.querySelectorAll('input[type="file"][data-max-bytes]').forEach((input) => {
  input.addEventListener('change', () => {
    const file = input.files?.[0];
    const max = Number(input.dataset.maxBytes);
    input.setCustomValidity(file && max && file.size > max ? `El archivo pesa ${(file.size / 1048576).toFixed(1)} MB y el máximo es ${(max / 1048576).toFixed(0)} MB.` : '');
    input.reportValidity();
  });
});

document.querySelectorAll('[data-uploading]').forEach((button) => {
  button.form?.addEventListener('submit', () => {
    button.disabled = true;
    button.textContent = button.dataset.uploading;
  });
});

document.querySelectorAll('.service-edit-form').forEach((form) => {
  form.addEventListener('submit', (event) => {
    const name = form.querySelector('[name="name"]');
    const duration = form.querySelector('[name="duration"]');
    if (!name.value.trim() || Number(duration.value) < 15) {
      event.preventDefault();
      name.reportValidity();
      duration.reportValidity();
    }
  });
});
// Colores de la página: el cuadro de color y el código hexadecimal se mantienen iguales,
// y el panel muestra el cambio al instante (se guarda al pulsar "Guardar colores").
document.querySelectorAll('input[type="color"][data-color-for]').forEach((picker) => {
  const text = document.getElementById(picker.dataset.colorFor);
  if (!text) return;
  const preview = (hex) => document.documentElement.style.setProperty(picker.dataset.colorVar, hex);
  picker.addEventListener('input', () => {
    text.value = picker.value.toUpperCase();
    preview(picker.value);
  });
  text.addEventListener('input', () => {
    const hex = text.value.trim().replace(/^#?/, '#');
    if (/^#[0-9a-f]{6}$/i.test(hex)) {
      picker.value = hex.toLowerCase();
      preview(hex);
    }
  });
});
