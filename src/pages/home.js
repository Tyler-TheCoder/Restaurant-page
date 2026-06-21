module.exports = function renderHome(content) {
    content.innerHTML = `
        <h1>Benvenuti a La Tavola</h1>
        <p>Authentic Italian cuisine in the heart of the city. Fresh ingredients, family recipes, and a warm atmosphere since 1985.</p>

        <h2>Offers</h2>
        <div style="display: grid; gap: 1rem; margin-top: 1rem;">
            <div style="background: #fdf6ed; padding: 1.2rem; border-radius: 12px; border-left: 4px solid #8b4513;">
                <h3 style="margin-bottom: 0.3rem;">Early Bird Special</h3>
                <p style="margin: 0;">20% off all pizzas before 6 PM. Dine-in only.</p>
            </div>
            <div style="background: #fdf6ed; padding: 1.2rem; border-radius: 12px; border-left: 4px solid #8b4513;">
                <h3 style="margin-bottom: 0.3rem;">Family Feast</h3>
                <p style="margin: 0;">Any 2 pizzas + 4 drinks for just $29.90.</p>
            </div>
            <div style="background: #fdf6ed; padding: 1.2rem; border-radius: 12px; border-left: 4px solid #8b4513;">
                <h3 style="margin-bottom: 0.3rem;">Free Dessert</h3>
                <p style="margin: 0;">Order any main course and get a free tiramisu on your birthday week.</p>
            </div>
        </div>
    `;
};
