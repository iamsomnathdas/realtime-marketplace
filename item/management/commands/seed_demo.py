"""
Seed the database with demo categories, users and items.

Usage:
    python manage.py seed_demo
    python manage.py seed_demo --flush   # remove existing demo data first
"""

import io
import random

from django.core.files.base import ContentFile
from django.core.management.base import BaseCommand
from django.contrib.auth.models import User

from item.models import Category, Item, Watchlist

try:
    from PIL import Image, ImageDraw
except ImportError:  # pragma: no cover
    Image = None


CATEGORIES = [
    "Electronics",
    "Furniture",
    "Books",
    "Sports",
    "Fashion",
    "Musical Instruments",
]

DEMO_USERS = [
    ("maya", "maya@demo.dev"),
    ("arjun", "arjun@demo.dev"),
    ("lena", "lena@demo.dev"),
]

DEMO_PASSWORD = "DemoPass123!"

ITEMS = [
    ("Electronics", "Vintage Film Camera", "Nikon FM2 with 50mm lens. Fully working, light seals replaced.", 185.0),
    ("Electronics", "Mechanical Keyboard", "Hot-swappable 75% board with tactile switches.", 95.0),
    ("Electronics", "Noise Cancelling Headphones", "Over-ear, 30h battery, case included.", 120.0),
    ("Furniture", "Mid-Century Teak Desk", "Restored Danish teak writing desk, 140cm.", 340.0),
    ("Furniture", "Ergonomic Office Chair", "Mesh back, adjustable lumbar support.", 175.0),
    ("Books", "The Pragmatic Programmer", "20th anniversary edition, like new.", 28.0),
    ("Books", "Designing Data-Intensive Applications", "Hardcover, first printing.", 42.0),
    ("Sports", "Carbon Road Bike", "56cm frame, Shimano 105 groupset, serviced.", 890.0),
    ("Sports", "Yoga Starter Kit", "Mat, blocks, strap and a carrying bag.", 35.0),
    ("Fashion", "Leather Messenger Bag", "Full-grain leather, fits a 15\" laptop.", 130.0),
    ("Fashion", "Vintage Denim Jacket", "90s Trucker jacket, size M, washed once.", 60.0),
    ("Musical Instruments", "Fender Stratocaster", "MIM 2014, with hard case, new strings.", 620.0),
    ("Musical Instruments", "61-Key MIDI Controller", "Semi-weighted keys, pads and faders.", 150.0),
]

PALETTES = [
    ("#6366f1", "#a855f7"),
    ("#0ea5e9", "#22d3ee"),
    ("#f59e0b", "#ef4444"),
    ("#10b981", "#14b8a6"),
    ("#ec4899", "#8b5cf6"),
]


def _placeholder_image(title):
    """Generate a simple gradient placeholder image for a demo item."""
    if Image is None:
        return None

    top, bottom = random.choice(PALETTES)
    img = Image.new("RGB", (800, 500))
    draw = ImageDraw.Draw(img)

    top_rgb = tuple(int(top[i:i + 2], 16) for i in (1, 3, 5))
    bottom_rgb = tuple(int(bottom[i:i + 2], 16) for i in (1, 3, 5))
    for y in range(500):
        blend = y / 499
        color = tuple(
            int(top_rgb[i] + (bottom_rgb[i] - top_rgb[i]) * blend)
            for i in range(3)
        )
        draw.line([(0, y), (800, y)], fill=color)

    buffer = io.BytesIO()
    img.save(buffer, format="JPEG", quality=85)
    slug = "".join(c if c.isalnum() else "-" for c in title.lower()).strip("-")
    return ContentFile(buffer.getvalue(), name=f"item_images/{slug}.jpg")


class Command(BaseCommand):
    help = "Seed demo categories, users and items so the marketplace is not empty."

    def add_arguments(self, parser):
        parser.add_argument(
            "--flush",
            action="store_true",
            help="Delete existing demo data before seeding.",
        )

    def handle(self, *args, **options):
        if options["flush"]:
            Watchlist.objects.all().delete()
            Item.objects.all().delete()
            Category.objects.all().delete()
            User.objects.filter(username__in=[u[0] for u in DEMO_USERS]).delete()
            self.stdout.write("Removed existing demo data.")

        categories = {}
        for name in CATEGORIES:
            category, _ = Category.objects.get_or_create(name=name)
            categories[name] = category

        users = []
        for username, email in DEMO_USERS:
            user, created = User.objects.get_or_create(
                username=username,
                defaults={"email": email},
            )
            if created:
                user.set_password(DEMO_PASSWORD)
                user.save()
            users.append(user)

        created_count = 0
        for index, (category_name, name, description, price) in enumerate(ITEMS):
            if Item.objects.filter(name=name).exists():
                continue

            item = Item(
                category=categories[category_name],
                name=name,
                description=description,
                price=price,
                is_sold=False,
                created_by=users[index % len(users)],
            )
            image_content = _placeholder_image(name)
            if image_content:
                item.image = image_content
            item.save()
            created_count += 1

        # Give the demo users a couple of watchlist entries so the
        # watchlist feature is visible out of the box.
        existing_items = list(Item.objects.all())[:3]
        for item in existing_items:
            Watchlist.objects.get_or_create(user=users[0], item=item)

        self.stdout.write(
            self.style.SUCCESS(
                f"Seeded {created_count} items across "
                f"{len(categories)} categories. Demo users: "
                f"{', '.join(u[0] for u in DEMO_USERS)} "
                f"(password: {DEMO_PASSWORD})."
            )
        )
