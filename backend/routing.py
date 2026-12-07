from django.urls import re_path

from conversation.consumers import ConversationConsumer
from item.consumers import ItemPresenceConsumer


websocket_urlpatterns = [
    re_path(
        r"ws/conversations/(?P<conversation_id>\d+)/$",
        ConversationConsumer.as_asgi(),
    ),
    re_path(
        r"ws/items/(?P<item_id>\d+)/$",
        ItemPresenceConsumer.as_asgi(),
    ),
]