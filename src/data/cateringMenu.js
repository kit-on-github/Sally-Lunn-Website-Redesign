const cateringMenu = {

    Sandwiches: [
        { id: 1, name: "Egg Salad & Cress", price: 65.00 },
        { id: 2, name: "English Cucumber & Cream Cheese", price: 65.00 },
        { id: 3, name: "Fresh Plum Tomato & English Cheddar w/or without Branston Pickle.", price: 69.00 },
        { id: 4, name: "Roasted Veggie Pate", price: 65.00 },
        { id: 5, name: "Fresh Mozzarella & Plum Tomato w/fresh basil", price: 85.00 },
        { id: 6, name: "English Stilton & Sliced Pear", price: 69.00 },
        { id: 7, name: "Sliced Egg & Anchovy", price: 85.00 },
        { id: 8, name: "Home Baked Smoked Ham w/apple butter or whole grain mustard.", price: 80.00 },
        { id: 9, name: "Home Baked Ham & Brie w/apple butter", price: 95.00 },
        { id: 10, name: "Home Baked Ham w/sliced Fuji apple", price: 89.00 },
        { id: 11, name: "Tarragon Chicken Salad", price: 79.00 },
        { id: 12, name: "Tarragon Chicken Salad w/avocado", price: 95.00 },
        { id: 13, name: "Fresh Mango & Curried Chicken Salad", price: 79.00 },
        { id: 14, name: "Fresh Roast Turkey w/mayo, lettuce & tomato", price: 85.00 },
        { id: 15, name: "Fresh Roast Turkey w/horseradish, cream cheese, sprouts, tomato & basil", price: 85.00 },
        { id: 16, name: "Fresh Roast Turkey w/bacon, arugula & fresh raspberry dressing", price: 90.00 },
        { id: 17, name: "Fresh Pink Salmon w/fresh dill mayo", price: 95.00 },
        { id: 18, name: "Fresh Shrimp w/pink mayo", price: 110.00 },
        { id: 19, name: "Smoked Nova Salmon w/whole grain mustard", price: 125.00 },
        { id: 20, name: "Smoked Nova Salmon w/sliced egg, lettuce", price: 125.00 },
        { id: 21, name: "Smoked Nova Salmon w/English cucumber", price: 125.00 },
        { id: 22, name: "Fresh Hummus w/garlic spread", price: 60.00 }
    ],

    SavouriePlatters: [
        { id: 1, name: "Ploughman’s Lunch", price: 95.00, description: "A selection of imported cheese, fresh fruit, Branston pickle & crusty bread. Serves 6-8." },
        { id: 2, name: "Fresh Veggie Platter", price: 69.00, description: "Fresh seasonal vegetables with four dips: Spicey tomato, stilton, curry & Caesar." },
        { id: 3, name: "Hand-Crafted Hot Appetizers (40 pieces)", price: 80.00, description: "A selection of English sausage rolls, stuffed vol au vents, curry tarts, mini quiches, nova pizza, cream cheese & bacon twist." },
        { id: 4, name: "Hand-crafted Cold Appetizers (40 pieces)", price: 75.00, description: "Goat cheese flans, nova salmon pinwheels, stuffed eggs, taramasalata squares, Stilton stuffed celery, Palma Ham & melon rolls, potted shrimp." },
        { id: 5, name: "Scotch Egg Platter", price: 59.96, description: "10 eggs: 40 quarters." },
        { id: 6, name: "Mini Pasty Platter", price: 85.00, description: "40 pasties: 10 lamb, 10 beef, 10 curried veggie, 10 chicken & asparagus. Same flavor may be ordered at same price." },
        { id: 7, name: "Chicken Caesar Wrap Platter", price: 75.00, description: "40 mini grilled chicken & Caesar salad wraps. Assorted wraps." },
        { id: 8, name: "Vegetarian Wrap Platter", price: 65.00, description: "Stilton w/walnut & fuji apple, curried fruits, hummus w/arugula, roasted veggies." }
    ],

    Salads : [
        { id: 1, name: "Mrs. Gaffney’s famous homemade potato salad", price: 5.00 },
        { id: 2, name: "Cabbage & fresh fruit", price: 6.50 },
        { id: 3, name: "House Salad", price: 7.00, description: "Crisp mesculin, tomato, cucumber, sprouts & croutons. Choice of dressing." },
        { id: 4, name: "Tri-coloured Ceasar Salad", price: 6.50, description: "Mesculin, romano, croutons." },
        { id: 5, name: "Baby Greens", price: 7.50, description: "w/English Stilton, fresh berries, croutons, raspberry vinagrette." }
    ],

    FromTheOven: [
        { id: 1, name: "Quiche", description: "Available flavors are: Spinach & Mozzarella, Vegetable & Cheddar, Tomato & Cheddar, Tomato & Mozzarella, Broccoli & Cheddar, Bacon & Cheddar, Ham & Swiss, Ham & Cheddar, Portabella Mushroom & Swiss, Portabella Mushroom & Bacon & Swiss, Turkey & Fuji apple & Smoked Gouda, Asparagus & Mascarpone, Zucchini & Swiss, Brie & Ham & Walnut, Seafood (subject to market price), Quiche Lorraine. Other flavors made to order. Medium: 15.00, Large: 35.00, Slice: 9.50. Medium: 6 slices, Large: 14 slices."},
        { id: 2, name: "Chicken Pot Pie", price: 14.00 },
        { id: 3, name: "Beef Wellington", price: "Varies"},
        { id: 4, name: "Vegetable Bake", price: 10.50 },
        { id: 5, name: "Vegetable Chilli", price: 10.50 },
        { id: 6, name: "Vegetable Tortilla", price: 10.50 },
        { id: 7, name: "Cottage Pie (per portion)", price: 13.00 },
        { id: 8, name: "Cornish Pastie", price: 9.50 },
        { id: 9, name: "Tiddy Oggi", price: 9.50 },
        { id: 10, name: "Seafood Roll", price: 9.50 },
        { id: 11, name: "Seafood Melt", price: 12.50 },
        { id: 12, name: "Cockney Pie", price: 12.50 },
        { id: 13, name: "Broccoli Swiss Melt", price: 12.50 }
    ],

    DessertPlatters: [
        { id: 1, name: "Tray of Mini-Desserts", price: 85.00, description: "A tray of 40 scrumptious confections (based on availability): Battenburg, Macaron, Lemon Slice, Chocolate Slice, Chocolate Covered Strawberry." },
    ]
}

export default cateringMenu;