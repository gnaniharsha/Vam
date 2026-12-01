/* VAM Coffee House menu, transcribed from the in-house menu (9 pages) as listed on Zomato, Nov 2026.
   Prices in rupees, taxes extra. Edit here: the page builds the menu from this file.
   Each item: [name, price, description?]. "assumed: true" marks a price the source image did not show clearly. */
window.VAM_MENU = [
  {
    id: 'coffee', title: 'Coffee', photo: 'layered-drinks', alt: 'An orange tonic cold brew and a layered matcha on a terrazzo table',
    note: 'Oat or almond milk +59 · Protein shot +119',
    groups: [
      { title: 'Hot', items: [
        ['Espresso / Macchiato', 139], ['Long Black / Americano', 179], ['Cortado', 199], ['Latte', 219],
        ['Flat White', 219], ['Cappuccino', 219], ['Affogato', 239], ['Mocha', 239],
        ['Spanish Latte', 249], ['Irish Latte', 249], ['Honey Cinnamon Latte', 249]
      ]},
      { title: 'Iced', items: [
        ['Iced Americano / Long Black', 219], ['Iced Hazelnut Latte', 239], ['Iced Orange Black', 259],
        ['Iced Vanilla Latte', 269], ['Iced Spanish Latte', 269], ['Iced Vietnamese', 269],
        ['Iced Cranberry Coffee', 279], ['Iced Tiramisu Latte', 299], ['Iced Irish Creme Latte', 299],
        ['Iced Vanilla Bean Latte', 299], ['Iced Biscoff Latte', 299], ['Iced Hazelnut Cookie Latte', 299],
        ['Iced Coconut Cloud Coffee', 299]
      ]},
      { title: 'French press & pour over · Ratnagiri Estate', items: [
        ['Golden Tropic Brew', 319, 'Tropical fruit, red-wine sweetness, a honeyed finish.'],
        ['Ruby Spark', 319, 'Red berries, winey acidity, a sparkling texture.']
      ]},
      { title: 'Cold brew', items: [
        ['Classic Cold Brew', 249], ['Caramel Cream Cold Brew', 249], ['Orange Tonic Cold Brew', 269],
        ['Cranberry Cold Brew', 279], ['Mocha Cream Cold Brew', 299], ['Irish Cream Cold Brew', 299],
        ['Mont Black Cold Brew', 309]
      ]}
    ]
  },
  {
    id: 'matcha', title: 'Matcha, crème & tea', photo: 'berry-cooler', alt: 'A berry cooler with a lime wheel beside a glass of iced tea',
    note: 'Crèmes come with or without coffee · Add espresso +69 · Protein +119',
    groups: [
      { title: 'Matcha', items: [
        ['Matcha Latte (hot / cold)', 279], ['Blueberry Matcha', 299], ['Strawberry Matcha', 299],
        ['Coconut Cloud Matcha', 319], ['Almond Date Matcha', 319], ['Mango Matcha', 319]
      ]},
      { title: 'Crème', items: [
        ['Classic Cold Coffee', 299], ['Mocha Cream', 299], ['Biscoff Crème', 299], ['Hazelnut Cookie Crème', 299],
        ['Peanut Butter Crème', 299], ['Brownie Blend Crème', 299], ['Oreo Crème', 299, '', true]
      ]},
      { title: 'Teas, by the pot', items: [
        ['Blue Flower', 219], ['Chamomile', 219], ['Earl Grey', 219], ['Kashmiri Kahwa', 219]
      ]},
      { title: 'Chocolate & iced tea', items: [
        ['Lemon Iced Tea', 259], ['Peach Iced Tea', 279], ['Hot Chocolate', 319], ['Cold Chocolate', 339]
      ]}
    ]
  },
  {
    id: 'coolers', title: 'Coolers & shakes', photo: 'burger-and-coolers', alt: 'Two mojitos and a burger with fries on the terrace',
    groups: [
      { title: 'Mojito & soda', items: [
        ['Lime Soda', 179], ['Virgin Mojito', 259], ['Guava Mojito', 259], ['Strawberry Mojito', 259], ['Yuzu Mojito', 299]
      ]},
      { title: 'Fresh juice', items: [
        ['Beetroot', 199], ['Watermelon', 219], ['Carrot', 229], ['Pineapple', 249], ['Apple', 269], ['Orange', 269], ['ABC', 299]
      ]},
      { title: 'Milkshakes', items: [
        ['Mango', 299], ['Strawberry', 299], ['Blueberry', 299]
      ]}
    ]
  },
  {
    id: 'breakfast', title: 'All-day breakfast', photo: 'omelette-platter', alt: 'An omelette platter with grilled vegetables on a dark plate',
    note: 'Served 8 am to midnight · Nutella +59 · Biscoff +79 · Egg +59 · Chicken +79 · Guacamole +99',
    groups: [
      { title: 'From the pan', items: [
        ['Classic / Nutella Oatmeal', 259, 'Creamy oats, wholesome or indulgent, depending on your mood.'],
        ['Masala French Toast', 289, 'Golden bread with gentle spices, crisp edges and a soft centre.'],
        ['Classic French Toast', 299, 'Vanilla-scented and pan-golden, with fresh cream, fruit and maple syrup.'],
        ['Classic Pancakes', 299, 'Light and airy, finished with butter, fresh cream, fruit and maple syrup.'],
        ['Masala Omelette Platter', 309, 'Fluffy eggs with warm Indian spices and crisp toast.'],
        ['Chicken & Cheese Omelette Platter', 359, 'A soft omelette folded with tender chicken and melted cheese.']
      ]},
      { title: 'Open toast', items: [
        ['Pesto Open Toast', 319, 'Fresh basil pesto on crisp toasted bread.'],
        ['Mushroom Cream Open Toast', 319, 'Creamy sautéed mushrooms over warm toast.'],
        ['Avocado Open Toast', 349, 'Creamy avocado on toasted bread with our signature salad.']
      ]}
    ]
  },
  {
    id: 'small-plates', title: 'Salads & small plates', photo: 'breakfast-spread', alt: 'A table of plates from above: toast, eggs, fries and drinks',
    groups: [
      { title: 'Salads', items: [
        ['Caesar Salad', 299, 'Crisp lettuce, parmesan, croutons, creamy dressing. Chicken +79'],
        ['Broccoli & Corn Salad', 329, 'Lettuce, broccoli, corn and bell pepper. Chicken +79'],
        ['Melon & Cheese Salad', 329, 'Juicy melon with creamy cheese and a light seasoning.']
      ]},
      { title: 'Fries & bread', items: [
        ['Salted Fries', 239], ['Peri Peri Fries', 269], ['Classic Garlic Bread', 269],
        ['Cheesy Garlic Bread', 299], ['Vegetable Croquettes', 299], ['Loaded Nachos', 299, 'Chicken +79'],
        ['Baked Loaded Fries', 309]
      ]},
      { title: 'To share', items: [
        ['Chicken Popcorn', 319, 'Juicy chicken bites, fried crisp, lightly peri-peri.'],
        ['Paneer Shashlik', 319, 'Char-grilled paneer with peppers, onions and smoky spices.'],
        ['Peri Peri Wings', 339], ['Buffalo Wings', 339],
        ['Tempura Fish', 399, 'Light, airy batter around tender fish.'], ['Fish and Chips', 399]
      ]}
    ]
  },
  {
    id: 'mains', title: 'Bowls, burgers & sandwiches', photo: 'rice-bowl', alt: 'A rice bowl with vegetables in a green ceramic bowl',
    note: 'Bowls: paneer +59 · chicken +79 · fish +99',
    groups: [
      { title: 'Rice bowls', items: [
        ['Peri-Peri Bowl', 349, 'Spicy peri-peri over grains and vegetables.'],
        ['Mexican Bowl', 349, 'Mexican-spiced grains with beans, corn and fresh salsa.'],
        ['Chickpea Protein Bowl', 369, 'Hearty chickpeas with grains and fresh vegetables.'],
        ['Chicken Shawarma Bowl', 429, 'Spiced chicken with rice and our signature sauces.']
      ]},
      { title: 'Burgers', items: [
        ['Veg American Cheese Burger', 259], ['Chicken Burger', 329], ['Cotto Cheese Burger', 339, 'Crisp paneer patty, melted cheese, creamy sauce.'],
        ['Shawarma Chicken Burger', 359], ['Italian Chicken Burger', 359]
      ]},
      { title: 'Sandwiches', items: [
        ['Club Sandwich', 299, 'Paneer +59 · Chicken +79'], ['Peri Peri Sandwich', 319, 'Paneer +59 · Chicken +79']
      ]}
    ]
  },
  {
    id: 'pasta-pizza', title: 'Pasta & pizza', photo: 'pizza-pull', alt: 'A slice of pizza lifted from the pan, cheese stretching',
    note: 'Pasta in penne or spaghetti, veg or chicken (+79) · Pizzas are 9 inch',
    groups: [
      { title: 'Pasta', items: [
        ['Aglio Olio', 359, 'Garlic, olive oil and chilli flakes.'], ['Arrabbiata', 379, 'Spicy tomato with Italian herbs.'],
        ['Alfredo', 379, 'Creamy white sauce with vegetables.'], ['Pesto', 379, 'Fresh basil pesto, gently nutty.'],
        ['Parmarosa', 379, 'A creamy tomato sauce.'], ['Indie Masala', 379, 'Indian spices in a bold, comforting pasta.']
      ]},
      { title: 'Pizza', items: [
        ['Margherita', 349, 'Tomato, mozzarella, fresh basil. Pineapple +69'], ['Fajita', 389, 'Chicken +79'],
        ['Pesto Cream', 399, 'Chicken +79'], ['California', 399, 'Veg, or chicken +79'],
        ['Barbecue Chicken', 459], ['Indie Style Paneer', 459], ['Peri-Peri Paneer', 479],
        ['Indie Style Chicken', 479], ['Peri-Peri Chicken', 499]
      ]}
    ]
  },
  {
    id: 'desserts', title: 'Desserts & bowls', photo: 'smoothie-bowl', alt: 'A smoothie bowl with berries and apple held in two hands',
    groups: [
      { title: 'Bakes', items: [
        ['Classic Cookie', 149], ['Double Choco Chip Cookie', 149], ['Classic Brownie', 199], ['Nutella Brownie', 219]
      ]},
      { title: 'Cheesecake & more', items: [
        ['Classic Cheesecake', 279], ['Chocolate Cheesecake', 299], ['Blueberry Cheesecake', 299],
        ['Molten Hot Chocolate Cheesecake', 379], ['Classic Tres Leches', 319], ['Chocolate Biscoff Tres Leches', 339], ['Tiramisu', 319]
      ]},
      { title: 'Smoothie bowls', items: [
        ['Chia Pudding', 299], ['Yogurt Bowl', 319], ['Berry Bowl Smoothie', 349]
      ]}
    ]
  }
];
