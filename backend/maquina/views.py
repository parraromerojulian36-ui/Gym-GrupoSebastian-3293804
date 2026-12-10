from django.shortcuts import render
from rest_framework import viewsets
from .models import Equipo, Mantenimiento
from .serializers import EquipoSerializer

def lista_equipos(request):
    equipos = Equipo.objects.all()
    return render(request, 'maquina/lista_equipos.html', {'equipos': equipos})


def historial_mantenimiento(request):
    mantenimientos = Mantenimiento.objects.select_related('equipo').all().order_by('-fecha_mantenimiento')
    return render(request, 'maquina/historial_mantenimiento.html', {'mantenimientos': mantenimientos})

def home(request):
    return render(request, 'maquina/home.html')


class EquipoViewSet(viewsets.ModelViewSet):
    queryset = Equipo.objects.all()
    serializer_class = EquipoSerializer


