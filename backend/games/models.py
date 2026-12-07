from django.db import models

class User(models.Model):
    id = models.CharField(max_length=64, primary_key=True)
    steam_id = models.CharField(db_column="steamId", max_length=64, unique=True)
    points = models.IntegerField(default=0)

    class Meta:
        db_table = "User"
        verbose_name = "Usuário Steam"
        verbose_name_plural = "Usuários Steam"

    def __str__(self):
        return f"SteamID: {self.steam_id} ({self.points} pts)"


class Meta(models.Model):
    id = models.CharField(max_length=64, primary_key=True)
    jogo = models.CharField(max_length=255)
    objetivo = models.TextField()
    points = models.IntegerField()
    concluido = models.BooleanField(default=False)
    dono_steam_id = models.ForeignKey(
        User,
        to_field="steam_id",
        db_column="donoSteamId",
        on_delete=models.CASCADE,
        related_name="metas",
    )

    class Meta:
        db_table = "Meta"
        verbose_name = "Meta"
        verbose_name_plural = "Metas"

    def __str__(self):
        return f"{self.jogo} - {self.objetivo[:30]}"


class DadosProgresso(models.Model):
    id = models.CharField(max_length=64, primary_key=True)
    hora_inicial = models.IntegerField(db_column="horaInicial")
    hora_final = models.IntegerField(db_column="horaFinal")
    hora_atual = models.IntegerField(db_column="horaAtual")
    trofeu_inicial = models.IntegerField(db_column="trofeuInicial")
    trofeu_final = models.IntegerField(db_column="trofeuFinal")
    trofeu_atual = models.IntegerField(db_column="trofeuAtual")
    meta = models.ForeignKey(
        Meta,
        db_column="metaId",
        on_delete=models.CASCADE,
        related_name="dados_progresso",
    )

    class Meta:
        db_table = "DadosProgresso"
        verbose_name = "Dado de Progresso"
        verbose_name_plural = "Dados de Progresso"


class Medalha(models.Model):
    id = models.CharField(max_length=64, primary_key=True)
    icon = models.CharField(max_length=255)
    objetivo = models.TextField()
    conquistada = models.BooleanField(default=False)
    adjetivo = models.CharField(max_length=255)
    dono_steam_id = models.ForeignKey(
        User,
        to_field="steam_id",
        db_column="donoSteamId",
        on_delete=models.CASCADE,
        related_name="medalhas",
    )

    class Meta:
        db_table = "Medalha"
        verbose_name = "Medalha"
        verbose_name_plural = "Medalhas"

    def __str__(self):
        return f"{self.adjetivo} ({self.dono_steam_id.steam_id})"


class Platinas(models.Model):
    id = models.CharField(max_length=64, primary_key=True)
    jogo = models.CharField(max_length=255)
    trofeu_inicial = models.IntegerField(db_column="trofeuInicial")
    trofeu_final = models.IntegerField(db_column="trofeuFinal")
    trofeu_atual = models.IntegerField(db_column="trofeuAtual")
    points = models.IntegerField()
    concluido = models.BooleanField(default=False)
    dono_steam_id = models.ForeignKey(
        User,
        to_field="steam_id",
        db_column="donoSteamId",
        on_delete=models.CASCADE,
        related_name="platinas",
    )

    class Meta:
        db_table = "Platinas"
        verbose_name = "Platina"
        verbose_name_plural = "Platinas"

    def __str__(self):
        return f"{self.jogo} - {self.trofeu_atual}/{self.trofeu_final}"


class GuiasPlatinas(models.Model):
    id = models.CharField(max_length=64, primary_key=True)
    jogo = models.CharField(max_length=255)
    conquista_api_name = models.CharField(
        db_column="conquistaApiName", max_length=255, null=True, blank=True
    )
    conquista_nome = models.CharField(
        db_column="conquistaNome", max_length=255, null=True, blank=True
    )
    titulo = models.CharField(max_length=255)
    descricao = models.TextField()
    texto = models.TextField()
    link = models.URLField(max_length=500)
    aprovado = models.BooleanField(default=False)
    dono_steam_id = models.ForeignKey(
        User,
        to_field="steam_id",
        db_column="donoSteamId",
        on_delete=models.CASCADE,
        related_name="guias_platinas",
    )

    class Meta:
        db_table = "guias_Platinas"
        verbose_name = "Guia de Platina"
        verbose_name_plural = "Guias de Platinas"

    def __str__(self):
        status = "Aprovado" if self.aprovado else "Pendente"
        return f"[{status}] {self.jogo} - {self.titulo}"

