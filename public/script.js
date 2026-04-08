document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');
    const servicesGrid = document.getElementById('servicesGrid');
    const submissionsTableBody = document.querySelector('#submissionsTable tbody');

    // Handle Contact Form Submission
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                message: document.getElementById('message').value
            };

            try {
                const response = await fetch('/api/contact', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(formData)
                });

                if (response.ok) {
                    alert('Message sent successfully!');
                    contactForm.reset();
                } else {
                    alert('Error sending message. Please try again.');
                }
            } catch (err) {
                console.error('Fetch error:', err);
            }
        });
    }

    // Load Dynamic Services
    if (servicesGrid) {
        fetch('/api/services')
            .then(res => res.json())
            .then(services => {
                servicesGrid.innerHTML = services.map(service => `
                    <div class="card">
                        <h3>${service.title}</h3>
                        <p>${service.description}</p>
                    </div>
                `).join('');
            })
            .catch(err => console.error('Error loading services:', err));
    }

    // Load Submissions for Admin Page
    if (submissionsTableBody) {
        fetch('/api/submissions')
            .then(res => res.json())
            .then(submissions => {
                if (submissions.length === 0) {
                    submissionsTableBody.innerHTML = '<tr><td colspan="4">No submissions found.</td></tr>';
                    return;
                }
                submissionsTableBody.innerHTML = submissions.map(sub => `
                    <tr>
                        <td>${sub.name}</td>
                        <td>${sub.email}</td>
                        <td>${sub.message}</td>
                        <td>${new Date(sub.timestamp).toLocaleString()}</td>
                    </tr>
                `).join('');
            })
            .catch(err => console.error('Error loading submissions:', err));
    }
});
