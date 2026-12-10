from rest_framework import serializers
from .models import Equipo, Mantenimiento


class EquipoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Equipo
        fields = [
            "id_equipo",
            "marca",
            "categoria",
            "numero_serie",
            "estado",
            "ubicacion",
            "imagen"
        ]



