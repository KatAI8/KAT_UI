from django.shortcuts import render

# Sample product data
products = [
    {
        'id': 1,
        'name': 'Galaxy 7 Running Shoes',
        'brand': 'Adidas',
        'category': 'Running',
        'price': 80.00,
        'image': 'galaxy-7.avif',
        'description': 'Versatile running shoes designed for comfort and durability on various terrains.',
        'sizes': ['7', '8', '9', '10', '11', '12'],
        'colors': ['Black', 'White', 'Grey'],
        'is_favorite': False,
        'url': 'https://www.adidas.com/us/galaxy-7-running-shoes/JQ2620.html'
    },
    {
        'id': 2,
        'name': 'Adizero SL2',
        'brand': 'Adidas',
        'category': 'Running',
        'price': 120.00,
        'image': 'adizero-sl.avif',
        'description': 'Lightweight racing shoes with responsive cushioning for speed training and race day.',
        'sizes': ['7', '8', '9', '10', '11', '12'],
        'colors': ['Blue', 'Black', 'White'],
        'is_favorite': False,
        'url': 'https://www.adidas.com/us/adizero-sl2/JI2986.html'
    },
    {
        'id': 3,
        'name': 'Zoom Fly 6',
        'brand': 'Nike',
        'category': 'Running',
        'price': 160.00,
        'image': 'nike_zoom_fly6.avif',
        'description': 'Road racing shoes with responsive foam and carbon plate for enhanced performance.',
        'sizes': ['7', '8', '9', '10', '11', '12'],
        'colors': ['Black', 'Grey'],
        'is_favorite': False,
        'url': 'https://www.nike.com/t/zoom-fly-6-mens-road-racing-shoes-wn2ALjkm/FN8454-001'
    },
    {
        'id': 4,
        'name': 'Zoom Rival Fly 4',
        'brand': 'Nike',
        'category': 'Running',
        'price': 105.00,
        'image': 'nike_zoom.avif',
        'description': 'Versatile road racing shoes with responsive cushioning for training and racing.',
        'sizes': ['7', '8', '9', '10', '11', '12'],
        'colors': ['White', 'Black'],
        'is_favorite': False,
        'url': 'https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/5cb2ff9f-b2cd-4d38-beb0-d12fe0e37598/NIKE+AIR+ZOOM+RIVAL+FLY+4.png'
    },
    {
        'id': 5,
        'name': 'Cloudrunner 2',
        'brand': 'On',
        'category': 'Running',
        'price': 149.99,
        'image': 'cloudrunner-2.avif',
        'description': 'Maximum cushioning and support for everyday running with On\'s signature CloudTec technology.',
        'sizes': ['7', '8', '9', '10', '11', '12'],
        'colors': ['Rock/Tangerine'],
        'is_favorite': False,
        'url': 'https://www.on.com/en-us/products/cloudrunner-2-m-3me1014/mens/rock-tangerine-shoes-3ME10144284'
    },
    {
        'id': 6,
        'name': 'Cloudflow 5',
        'brand': 'On',
        'category': 'Running',
        'price': 149.99,
        'image': 'cloudflow-5.avif',
        'description': 'Lightweight and responsive running shoes for training and racing with Helion superfoam.',
        'sizes': ['7', '8', '9', '10', '11', '12'],
        'colors': ['White/Lime'],
        'is_favorite': False,
        'url': 'https://www.on.com/en-us/products/cloudflow-5-m-3mf1011/mens/white-lime-shoes-3MF10112929'
    },
]

# Sample chat messages
chat_messages = [
    {'sender': 'assistant', 'content': 'Hi! I\'m your personal fashion AI assistant. I can help you discover new styles, create outfits, and find pieces that match your taste. What would you like to explore today?'},
    {'sender': 'user', 'content': 'I\'m looking for a casual fall outfit for weekend brunch'},
]

# Cart and favorites (would be stored in a database in a real application)
cart_items = []
favorite_items = []

def home(request):
    context = {
        'products': products,
        'chat_messages': chat_messages,
        'title': 'Kat AI - Your Personal Style Assistant'
    }
    return render(request, 'home.html', context)

def product_detail(request, product_id):
    product = next((p for p in products if p['id'] == product_id), None)
    if not product:
        # Handle product not found
        return render(request, '404.html')
    
    context = {
        'product': product,
        'title': f'{product["name"]} - Kat AI'
    }
    return render(request, 'product_detail_new.html', context)

def favorites(request):
    # In a real app, this would be fetched from the database
    # For demo, we'll use the global favorite_items list
    context = {
        'favorite_items': [p for p in products if p['is_favorite']],
        'title': 'My Favorites - Kat AI'
    }
    return render(request, 'favorites.html', context)

def cart(request):
    # In a real app, this would be fetched from the database
    # For demo, we'll use the global cart_items list
    cart_total = sum(item['price'] for item in cart_items)
    
    context = {
        'cart_items': cart_items,
        'cart_total': cart_total,
        'title': 'Shopping Cart - Kat AI'
    }
    return render(request, 'cart.html', context)
