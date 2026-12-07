from channels.generic.websocket import AsyncJsonWebsocketConsumer


def _group_size(channel_layer, group_name):
    """
    Best-effort live viewer count.

    Most channel layers expose a local ``groups`` mapping that already
    contains the current channel (group_add runs before we count on
    connect, group_discard runs before we count on disconnect), so the
    set size is the exact count. Falls back to 1 when the layer does
    not expose it.
    """
    groups = getattr(channel_layer, "groups", None)
    if not groups:
        return 1
    return len(groups.get(group_name, set())) or 1


class ItemPresenceConsumer(AsyncJsonWebsocketConsumer):
    """
    Live "viewing now" presence for an item detail page.

    Anyone (including anonymous visitors) can open the socket and
    receive the number of people currently viewing the item.
    """

    async def connect(self):
        self.item_id = self.scope["url_route"]["kwargs"]["item_id"]
        self.group_name = f"item_presence_{self.item_id}"

        await self.channel_layer.group_add(self.group_name, self.channel_name)
        await self.accept()

        await self._broadcast_count()

    async def disconnect(self, close_code):
        if not hasattr(self, "group_name"):
            return

        await self.channel_layer.group_discard(
            self.group_name,
            self.channel_name,
        )
        await self._broadcast_count()

    async def receive_json(self, content, **kwargs):
        # Clients may send pings; treat anything as a heartbeat.
        pass

    async def viewer_count_event(self, event):
        await self.send_json(
            {
                "type": "viewer_count",
                "item_id": self.item_id,
                "viewers": max(1, event.get("viewers", 1)),
            }
        )

    async def _broadcast_count(self):
        await self.channel_layer.group_send(
            self.group_name,
            {
                "type": "viewer_count_event",
                "viewers": _group_size(self.channel_layer, self.group_name),
            },
        )
