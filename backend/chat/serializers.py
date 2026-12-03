from rest_framework import serializers

class MessageSerializer(serializers.Serializer):
    role = serializers.ChoiceField(choices=["user", "assistant"])
    content = serializers.CharField(max_length=4000)

class ChatRequestSerializer(serializers.Serializer):
    messages = MessageSerializer(many=True)

class DaySerializer(serializers.Serializer):
    day = serializers.IntegerField()
    place = serializers.CharField()
    activities = serializers.ListField(child=serializers.CharField())
    cost_usd = serializers.IntegerField(required=False, allow_null=True)

class ItinerarySerializer(serializers.Serializer):
    title = serializers.CharField()
    days = DaySerializer(many=True)

class ModelOutputSerializer(serializers.Serializer):
    reply = serializers.CharField()
    itinerary = ItinerarySerializer(allow_null=True, required=False)