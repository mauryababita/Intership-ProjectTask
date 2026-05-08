// Task 5: API Integration
document.getElementById('fetchBtn').addEventListener('click', async () => {
    const container = document.getElementById('dataContainer');
    container.innerHTML = "Loading...";
    try {
        const res = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=4');
        const data = await res.json();
        container.innerHTML = "";
        data.forEach(post => {
            const div = document.createElement('div');
            div.className = 'post-card';
            div.innerHTML = `<h4>${post.title}</h4><p>${post.body}</p>`;
            container.appendChild(div);
        });
    } catch (e) {
        container.innerHTML = "Error fetching data.";
    }
});

// Task 6: Form Validation
document.getElementById('advancedForm').addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;

    if(name.length < 3) {
        document.getElementById('nameError').innerText = "Name too short";
        isValid = false;
    } else {
        document.getElementById('nameError').innerText = "";
    }

    if(!email.includes('@')) {
        document.getElementById('emailError').innerText = "Invalid email";
        isValid = false;
    } else {
        document.getElementById('emailError').innerText = "";
    }

    if(isValid) {
        document.getElementById('successMsg').style.display = "block";
    }
});
