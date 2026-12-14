
// WORKINGTECH
// Archivo principal de JavaScript

console.log("WORKINGTECH: Página iniciada correctamente");

// ENVÍO DEL FORMULARIO DE CONTACTO
const contactForm = document.querySelector(
    '.contact-container form'
);

const formSuccess = document.getElementById('form-success');

if (contactForm && formSuccess) {
    contactForm.addEventListener('submit', async function (event) {
        event.preventDefault();

        const submitButton = contactForm.querySelector(
            'button[type="submit"]'
        );

        submitButton.disabled = true;
        submitButton.textContent = 'Enviando...';

        try {
            const response = await fetch(contactForm.action, {
                method: 'POST',
                body: new FormData(contactForm),
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                contactForm.hidden = true;
                submitButton.textContent = 'Mensaje enviado ✓';
                formSuccess.hidden = false;
                formSuccess.scrollIntoView({
                    behavior: 'smooth',
                    block: 'center'
                });
                contactForm.reset();
            } else {
                throw new Error('No se pudo enviar el formulario.');
            }

        } catch (error) {
            alert('No se pudo enviar tu mensaje. Inténtalo nuevamente.');
            submitButton.disabled = false;
            submitButton.textContent = 'Enviar mensaje →';
        }
    });
}
// VOLVER A ENVIAR OTRA CONSULTA
const newMessageButton = document.getElementById('new-message-button');

if (newMessageButton) {
    newMessageButton.addEventListener('click', function () {
        formSuccess.hidden = true;
        contactForm.hidden = false;

        contactForm.reset();

        contactForm.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        });
    });
}