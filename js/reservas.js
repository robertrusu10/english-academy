function nextStep(step) {
    if(step === 1 && !document.getElementById('curso').value) return alert('Elige un curso');
    if(step === 2 && (!document.getElementById('nombre').value || !document.getElementById('email').value)) return alert('Rellena tus datos');
    
    if(step === 2) {
        document.getElementById('res-curso').textContent = document.getElementById('curso').options[document.getElementById('curso').selectedIndex].text;
        document.getElementById('res-nombre').textContent = document.getElementById('nombre').value;
    }
    
    document.getElementById(`step-${step}`).classList.remove('active');
    document.getElementById(`step-${step+1}`).classList.add('active');
    document.querySelectorAll('.dot')[step].classList.add('active');
}

function prevStep(step) {
    document.getElementById(`step-${step}`).classList.remove('active');
    document.getElementById(`step-${step-1}`).classList.add('active');
    document.querySelectorAll('.dot')[step-1].classList.remove('active');
}

document.getElementById('bookingForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    document.getElementById('step-3').classList.remove('active');
    document.getElementById('step-success').classList.add('active');
    document.querySelector('.progress').style.display = 'none';
});