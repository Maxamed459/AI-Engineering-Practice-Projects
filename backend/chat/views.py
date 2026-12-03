import logging
from rest_framework import status
from rest_framework.views import APIView
from rest_framework.response import Response
from .serializers import ChatRequestSerializer
from .services import get_reply

logger = logging.getLogger(__name__)


class ChatView(APIView):
    def post(self, request):
        serializer = ChatRequestSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        try:
            result = get_reply(serializer.validated_data["messages"])
        except Exception:
            logger.exception("Groq call failed")
            return Response(
                {"detail": "Moodelka ma jawaabin. Fadlan mar kale isku day."},
                status=status.HTTP_502_BAD_GATEWAY,
            )

        return Response(result)  # {"reply": "...", "itinerary": {...} or None}