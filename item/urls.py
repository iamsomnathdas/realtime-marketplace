from django.urls import path

from .views import (
    CategoryListView,
    ItemListCreateView,
    ItemDetailView,
    WatchlistListView,
    WatchlistToggleView,
)

app_name = "item"

urlpatterns = [
    path("", ItemListCreateView.as_view(), name="item-list-create"),
    path("categories/", CategoryListView.as_view(), name="category-list"),
    path("watchlist/", WatchlistListView.as_view(), name="watchlist-list"),
    path("<int:pk>/", ItemDetailView.as_view(), name="item-detail"),
    path("<int:pk>/watchlist/", WatchlistToggleView.as_view(), name="watchlist-toggle"),
]
