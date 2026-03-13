document.getElementById('registrationForm').addEventListener('submit', function(e) {
    [span_9](start_span)e.preventDefault(); // Prevent page reload[span_9](end_span)

    const form = e.target;
    const name = document.getElementById('fullName');
    const email = document.getElementById('email');
    const phone = document.getElementById('phone');
    const dob = document.getElementById('dob');
    const gender = document.getElementById('gender');
    const college = document.getElementById('college');
    const event = document.getElementById('event');
    const mode = document.querySelector('input[name="mode"]:checked');
    const confirm = document.getElementById('confirm');

    let isValid = true;

    [span_10](start_span)[span_11](start_span)// 1. Validation Logic[span_10](end_span)[span_11](end_span)
    function validate(field, condition) {
        if (condition) {
            field.classList.add('valid');
            field.classList.remove('invalid');
        } else {
            field.classList.add('invalid');
            field.classList.remove('valid');
            isValid = false;
        }
    }

    validate(name, name.value.trim() !== "");
    validate(email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)); [span_12](start_span)// Regex for email[span_12](end_span)
    validate(phone, /^\d{10}$/.test(phone.value));
    validate(dob, dob.value !== "");
    validate(gender, gender.value !== "");
    validate(college, college.value.trim() !== "");
    validate(event, event.value !== "");
    
    [span_13](start_span)[span_14](start_span)// Checkbox and Radio Validation[span_13](end_span)[span_14](end_span)
    if (!mode) { alert("Please select a mode of participation."); isValid = false; }
    if (!confirm.checked) { alert("Please confirm the details."); isValid = false; }

    if (isValid) {
        addParticipant(name.value, email.value, phone.value, event.value, mode.value);
        showSuccess();
        form.reset(); [span_15](start_span)// Clear form[span_15](end_span)
        resetBorders();
    }
});

[span_16](start_span)// 2. Dynamic Table Update[span_16](end_span)
function addParticipant(name, email, phone, event, mode) {
    const tableBody = document.querySelector('#participantTable tbody');
    const row = document.createElement('tr'); [span_17](start_span)// Dynamic creation[span_17](end_span)

    row.innerHTML = `
        <td>${name}</td>
        <td>${email}</td>
        <td>${phone}</td>
        <td>${event}</td>
        <td>${mode}</td>
        <td><button class="delete-btn" onclick="deleteRow(this)">Delete</button></td>
    `;

    tableBody.appendChild(row);
    updateCount();
}

[span_18](start_span)// 3. Success Message with Timeout[span_18](end_span)
function showSuccess() {
    const msg = document.getElementById('success-message');
    msg.classList.remove('hidden');
    setTimeout(() => {
        msg.classList.add('hidden');
    }, 3000);
}

[span_19](start_span)// 4. Bonus: Delete and Counter[span_19](end_span)
function deleteRow(btn) {
    btn.closest('tr').remove();
    updateCount();
}

function updateCount() {
    const count = document.querySelectorAll('#participantTable tbody tr').length;
    document.getElementById('participantCount').innerText = count;
}

function resetBorders() {
    document.querySelectorAll('.form-group input, select').forEach(el => {
        el.classList.remove('valid', 'invalid');
    });
}
