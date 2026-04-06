const lista = document.getElementById("divlista")

const btn = document.getElementById('btnEnviar');

btn.addEventListener('click', () => {
    const inputNome = document.getElementById('nome').value;
    const inputCPF = document.getElementById('cpf').value;
    const inputTel = document.getElementById('tel').value;
    const inputEmail = document.getElementById('email').value;

    lista.innerHTML += `-> ${inputNome} - ${inputCPF} - ${inputTel} - ${inputEmail}<br>`;
})
