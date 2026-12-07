from django.db import models
from django.contrib.auth.models import User
# Create your models here.
class Category(models.Model):
    name = models.CharField(max_length=255)
    class Meta:
        ordering = ('name',)
        verbose_name_plural="Categories"
    
    def __str__(self):
        return self.name
class Item(models.Model):
    category=models.ForeignKey(Category,related_name="items",on_delete=models.CASCADE)
    name=models.CharField(max_length=255) 
    description=models.TextField(blank=True,null=True)
    price=models.FloatField()   
    image=models.ImageField(upload_to="item_images/",blank=True,null=True)  
    is_sold=models.BooleanField(default=False)
    created_at=models.DateTimeField(auto_now_add=True)
    created_by=models.ForeignKey(User,related_name="items",on_delete=models.CASCADE)

    def __str__(self):
        return self.name

class Watchlist(models.Model):
    user = models.ForeignKey(
        User,
        related_name="watchlist_items",
        on_delete=models.CASCADE,
    )
    item = models.ForeignKey(
        Item,
        related_name="watchers",
        on_delete=models.CASCADE,
    )
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ("user", "item")
        ordering = ("-created_at",)

    def __str__(self):
        return f"{self.user.username} watches {self.item.name}"