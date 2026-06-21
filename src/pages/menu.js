function menuItem(name, desc, price) {
    return `
        <div class="menu-item">
            <div>
                <strong style="font-size: 1.1rem;">${name}</strong>
                <p style="margin: 0.2rem 0 0 0; font-size: 0.9rem; color: #6b4c3b;">${desc}</p>
            </div>
            <span style="font-family: 'Playfair Display', serif; font-size: 1.2rem; font-weight: 700; color: #8b4513; white-space: nowrap; margin-left: 1rem;">${price}</span>
        </div>
    `;
}

module.exports = function renderMenu(content) {
    content.innerHTML = `
        <h1>Our Menu</h1>

        <h2>Pizzas</h2>
        <div style="display: grid; gap: 0.8rem; margin-bottom: 2rem;">
            ${menuItem('Margherita', 'Tomato sauce, mozzarella, fresh basil', '$11.90')}
            ${menuItem('Pepperoni', 'Tomato sauce, mozzarella, pepperoni', '$13.50')}
            ${menuItem('Quattro Formaggi', 'Mozzarella, gorgonzola, parmesan, fontina', '$15.90')}
            ${menuItem('Prosciutto e Rucola', 'Tomato sauce, mozzarella, prosciutto, arugula, parmesan', '$16.50')}
        </div>

        <h2>Burgers</h2>
        <div style="display: grid; gap: 0.8rem; margin-bottom: 2rem;">
            ${menuItem('Classic Beef', 'Angus beef, lettuce, tomato, onion, pickles, secret sauce', '$14.90')}
            ${menuItem('Smoky Bacon', 'Angus beef, smoked bacon, cheddar, BBQ sauce, onion rings', '$16.90')}
            ${menuItem('Mushroom Swiss', 'Angus beef, sautéed mushrooms, swiss cheese, garlic aioli', '$15.90')}
        </div>

        <h2>Sandwiches</h2>
        <div style="display: grid; gap: 0.8rem; margin-bottom: 2rem;">
            ${menuItem('Grilled Chicken', 'Marinated chicken breast, lettuce, tomato, mayo on ciabatta', '$12.90')}
            ${menuItem('Italian Sub', 'Salami, ham, provolone, peppers, vinaigrette on baguette', '$13.50')}
            ${menuItem('Veggie Delight', 'Roasted vegetables, hummus, spinach, avocado on sourdough', '$12.50')}
        </div>
    `;
};
