document.getElementById('contactForm').addEventListener('submit', async (e) => {
    e.preventDefault(); // Prevents the browser from refreshing the page

    // Get form inputs
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    const responseMessage = document.getElementById('formResponse');

    // ==========================================
    // 🌐 BACKEND CONFIGURATION
    // ==========================================
    // 🛠️ Local Testing URL: Use this while building on your computer
    const LOCAL_URL = 'http://localhost:5000/api/contact'; 
    
    // 🚀 Production URL: Replace this with your actual live Render link once deployed!
    const PRODUCTION_URL = 'https://your-backend-repo.onrender.com/api/contact'; 

    // Toggle this to false once you deploy your backend to Render!
    const isTestingLocally = true; 
    const BACKEND_URL = isTestingLocally ? LOCAL_URL : PRODUCTION_URL;

    // UI Updates: Provide instant visual feedback to the user
    responseMessage.textContent = "Sending message...";
    responseMessage.style.color = "#38bdf8"; // Neon accent blue

    try {
        const response = await fetch(BACKEND_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name, email, message })
        });

        const data = await response.json();

        if (response.ok) {
            // Success state
            responseMessage.textContent = "✅ Message sent successfully! Thanks for reaching out.";
            responseMessage.style.color = "#4ade80"; // Premium green accent
            document.getElementById('contactForm').reset(); // Clears the form inputs
        } else {
            // Server error response
            responseMessage.textContent = `❌ Error: ${data.message || 'Something went wrong on the server.'}`;
            responseMessage.style.color = "#f87171"; // Error red
        }
    } catch (error) {
        // Network errors (e.g., backend server isn't running or blocked by CORS)
        console.error("Connection Error:", error);
        responseMessage.textContent = "❌ Failed to connect to the backend API. Ensure your backend server is running.";
        responseMessage.style.color = "#f87171";
    }
});