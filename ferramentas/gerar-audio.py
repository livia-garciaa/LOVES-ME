"""Gera a trilha e os três efeitos do jogo a partir de síntese sonora.

Não utiliza gravações, samples, músicas ou bibliotecas de áudio externas.
Execute com Python 3 para recriar os arquivos WAV.
"""
from array import array
from math import exp, pi, sin
from pathlib import Path
import sys
import wave

TAXA = 22050
DESTINO = Path(__file__).resolve().parents[1] / "assets" / "audio"


def frequencia(nota):
    return 440 * 2 ** ((nota - 69) / 12)


def nota_suave(buffer, nota, inicio, duracao, volume, ataque=0.035, macia=False):
    """Mistura uma nota com entrada suave e cauda que pode atravessar a emenda."""
    f = frequencia(nota)
    total = int(duracao * TAXA)
    for i in range(total):
        t = i / TAXA
        ganho = min(1, t / ataque, (duracao - t) / 0.13)
        ganho *= exp(-t * (0.86 if macia else 2.9))
        fase = 2 * pi * f * t
        onda = sin(fase) + 0.16 * sin(2 * fase) + 0.035 * sin(3 * fase)
        buffer[(int(inicio * TAXA) + i) % len(buffer)] += onda * ganho * volume


def salvar(nome, dados, pico):
    maximo = max(abs(x) for x in dados) or 1
    pcm = array("h", (round(x / maximo * pico * 32767) for x in dados))
    if sys.byteorder != "little":
        pcm.byteswap()
    with wave.open(str(DESTINO / nome), "wb") as arq:
        arq.setnchannels(1)
        arq.setsampwidth(2)
        arq.setframerate(TAXA)
        arq.writeframes(pcm.tobytes())


def trilha():
    # Quatro frases delicadas em 6/8, com notas espaçadas e harmonia própria.
    # As caudas são somadas circularmente, sem salto de volume no reinício.
    compasso = 3.2
    dados = [0.0] * round(4 * compasso * TAXA)
    frases = [
        ((48, 55, 59, 64), ((0.0, 72), (0.8, 76), (1.6, 74), (2.13, 71))),
        ((45, 52, 55, 60), ((0.27, 69), (1.07, 72), (1.86, 76), (2.67, 79))),
        ((41, 48, 52, 57), ((0.0, 77), (0.8, 72), (1.6, 69), (2.4, 67))),
        ((43, 50, 55, 60), ((0.27, 74), (1.33, 71), (2.13, 69), (2.67, 67))),
    ]
    for indice, (acorde, melodia) in enumerate(frases):
        base = indice * compasso
        for i, nota in enumerate(acorde):
            nota_suave(dados, nota, base + i * 0.22, 3.0, 0.16 if i == 0 else 0.085, 0.14, True)
        for tempo, nota in melodia:
            nota_suave(dados, nota, base + tempo, 1.55, 0.22, 0.025)
            nota_suave(dados, nota, base + tempo + 0.24, 1.2, 0.027, 0.05)
    return dados


def petala():
    duracao = 0.31
    dados = []
    for i in range(round(TAXA * duracao)):
        t = i / TAXA
        envoltoria = min(t / 0.014, 1, (duracao - t) / 0.06) * exp(-12 * t)
        fase = 2 * pi * (680 * t - 340 * t * t)
        dados.append(envoltoria * (sin(fase) + 0.14 * sin(1.5 * fase)))
    return dados


def pop():
    duracao = 0.18
    dados = []
    for i in range(round(TAXA * duracao)):
        t = i / TAXA
        envoltoria = min(1, t / 0.014, (duracao - t) / 0.035) * exp(-18 * t)
        dados.append(envoltoria * sin(2 * pi * (480 * t - 550 * t * t)))
    return dados


def coracao():
    dados = [0.0] * round(TAXA * 1.15)
    for inicio, nota in [(0, 76), (0.10, 79), (0.22, 84)]:
        nota_suave(dados, nota, inicio, 0.9, 0.2, 0.025)
    return dados


if __name__ == "__main__":
    DESTINO.mkdir(parents=True, exist_ok=True)
    salvar("meadow-melody.wav", trilha(), 0.42)
    salvar("petal-pick.wav", petala(), 0.30)
    salvar("soft-pop.wav", pop(), 0.24)
    salvar("heart-chime.wav", coracao(), 0.38)
