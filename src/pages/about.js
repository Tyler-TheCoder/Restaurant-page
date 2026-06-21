module.exports = function renderAbout(content) {
    content.innerHTML = `
        <h1>About Us</h1>
        <p>La Tavola opened its doors in 1985, born from the Nonna Maria's passion for bringing people together over good food.</p>
        <p>We source our ingredients locally whenever possible and make everything from scratch — from our hand-kneaded pizza dough to our slow-simmered marinara sauce.</p>
        <p>Come join us for a meal, and feel right at home.</p>

        <div style="margin-top: 2rem; padding: 1.5rem; background: #fdf6ed; border-radius: 12px;">
            <h3>Hours</h3>
            <p style="margin: 0;"><strong>Mon–Fri:</strong> 11:00 AM – 10:00 PM</p>
            <p style="margin: 0;"><strong>Sat–Sun:</strong> 10:00 AM – 11:00 PM</p>
        </div>

        <div style="margin-top: 1rem; padding: 1.5rem; background: #fdf6ed; border-radius: 12px;">
            <h3>Contact</h3>
            <p style="margin: 0;">📍 123 Via Romano, Downtown</p>
            <p style="margin: 0;">📞 (555) 123-4567</p>
            <p style="margin: 0;">✉️ hello@latavola.com</p>
        </div>
    `;
};
