document.getElementById('feedbackForm').addEventListener('submit', async (e) => {
    e.preventDefault(); 

    const statusDisplay = document.getElementById('formStatus');
    statusDisplay.innerText = 'Відправка...';
    statusDisplay.style.color = 'blue';


    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value
    };

    try {
        const response = await fetch('/api/contact', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });

        const result = await response.json();

        if (response.ok) {
            statusDisplay.innerText = 'Успішно: ' + result.message;
            statusDisplay.style.color = 'green';
            document.getElementById('feedbackForm').reset(); 
        } else {
            statusDisplay.innerText = 'Помилка: ' + result.message;
            statusDisplay.style.color = 'red';
        }
    } catch (error) {
        statusDisplay.innerText = 'Помилка мережі або сервера';
        statusDisplay.style.color = 'red';
    }
});