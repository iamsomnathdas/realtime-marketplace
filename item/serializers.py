from rest_framework import serializers

from .models import Category, Item, Watchlist


class CategorySerializer(serializers.ModelSerializer):

    class Meta:
        model = Category
        fields = "__all__"


class ItemSerializer(serializers.ModelSerializer):
    image = serializers.SerializerMethodField()
    created_by = serializers.PrimaryKeyRelatedField(read_only=True)
    created_by_username = serializers.CharField(
        source="created_by.username", read_only=True
    )
    watcher_count = serializers.SerializerMethodField()
    is_watching = serializers.SerializerMethodField()

    class Meta:
        model = Item
        fields = [
            "id",
            "category",
            "name",
            "description",
            "price",
            "image",
            "is_sold",
            "created_at",
            "created_by",
            "created_by_username",
            "watcher_count",
            "is_watching",
        ]

    def get_watcher_count(self, obj):
        return obj.watchers.count()

    def get_is_watching(self, obj):
        user = self.context.get("request").user if self.context.get("request") else None
        if not user or not user.is_authenticated:
            return False
        return Watchlist.objects.filter(user=user, item=obj).exists()

    def get_image(self, obj):
        request = self.context.get("request")

        if obj.image:
            if request:
                return request.build_absolute_uri(
                    obj.image.url
                )

            return obj.image.url

        return None