from django.contrib import admin
from .models import User, Meta, DadosProgresso, Medalha, Platinas, GuiasPlatinas

@admin.register(User)
class UserAdmin(admin.ModelAdmin):
    list_display = ("steam_id", "points")
    search_fields = ("steam_id",)

@admin.register(Meta)
class MetaAdmin(admin.ModelAdmin):
    list_display = ("jogo", "objetivo", "points", "concluido", "dono_steam_id")
    list_filter = ("concluido", "jogo")
    search_fields = ("jogo", "objetivo", "dono_steam_id__steam_id")

@admin.register(DadosProgresso)
class DadosProgressoAdmin(admin.ModelAdmin):
    list_display = ("meta", "hora_atual", "hora_final", "trofeu_atual", "trofeu_final")

@admin.register(Medalha)
class MedalhaAdmin(admin.ModelAdmin):
    list_display = ("adjetivo", "objetivo", "conquistada", "dono_steam_id")
    list_filter = ("conquistada",)
    search_fields = ("adjetivo", "objetivo")

@admin.register(Platinas)
class PlatinasAdmin(admin.ModelAdmin):
    list_display = ("jogo", "trofeu_atual", "trofeu_final", "points", "concluido", "dono_steam_id")
    list_filter = ("concluido", "jogo")
    search_fields = ("jogo", "dono_steam_id__steam_id")

@admin.register(GuiasPlatinas)
class GuiasPlatinasAdmin(admin.ModelAdmin):
    list_display = ("jogo", "titulo", "conquista_nome", "aprovado", "dono_steam_id")
    list_filter = ("aprovado", "jogo")
    search_fields = ("jogo", "titulo", "descricao", "dono_steam_id__steam_id")
    actions = ["aprovar_guias"]

    @admin.action(description="Aprovar guias selecionados")
    def aprovar_guias(self, request, queryset):
        queryset.update(aprovado=True)

