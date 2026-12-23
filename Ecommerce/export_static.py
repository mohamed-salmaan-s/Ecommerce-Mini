"""Render the Django storefront as static files for Netlify."""

import os
from pathlib import Path
from shutil import copytree, rmtree

import django
from django.test import Client
from django.urls import reverse


def render_storefront(destination):
    from shop.views import products

    client = Client(HTTP_HOST="localhost")
    paths = [reverse("home")]
    paths.extend(reverse("detail", args=[product["id"]]) for product in products)

    for path in paths:
        response = client.get(path)
        if response.status_code != 200:
            raise RuntimeError(f"Unable to export {path}: HTTP {response.status_code}")

        page = destination / path.lstrip("/") / "index.html"
        page.parent.mkdir(parents=True, exist_ok=True)
        page.write_bytes(response.content)


def main():
    os.environ.setdefault("DJANGO_SETTINGS_MODULE", "ecommerce.settings")
    django.setup()

    project_dir = Path(__file__).resolve().parent
    destination = project_dir / "dist"
    if destination.exists():
        rmtree(destination)

    render_storefront(destination)
    copytree(project_dir / "shop" / "static", destination / "static")


if __name__ == "__main__":
    main()
