<div align="center">

<a href="https://github.com/livia-garciaa"><img src="https://raw.githubusercontent.com/livia-garciaa/livia-garciaa/main/limen-banner.png" width="560" alt="LIMEN · Lab Criativo"></a>

# ✦ LOVES ME ✦

Uma pequena experiência sobre sentimentos: uma flor, doze pétalas e uma pergunta.

**LIMEN · Lab Criativo** &nbsp;·&nbsp; Experiência interativa &nbsp;·&nbsp; 2026

[**✧ Acessar o projeto**](https://livia-garciaa.github.io/LOVES-ME/) &nbsp;·&nbsp; [**Ver código-fonte**](https://github.com/livia-garciaa/LOVES-ME/tree/main) &nbsp;·&nbsp; [**Baixar ZIP**](https://github.com/livia-garciaa/LOVES-ME/archive/refs/heads/main.zip)

<a href="https://livia-garciaa.github.io/LOVES-ME/docs/apresentacao/demonstracao.mp4"><img src="docs/apresentacao/preview.jpg" width="850" alt="A flor interativa"></a>

[▶ Assistir à demonstração (até 10 s · Full HD)](https://livia-garciaa.github.io/LOVES-ME/docs/apresentacao/demonstracao.mp4) · [Arquivo MP4](docs/apresentacao/demonstracao.mp4)

<sub>Captura do projeto em execução · Full HD (1920 × 1080) · Demonstração sem áudio</sub>

</div>

<details>
<summary>✧ Mais imagens do projeto</summary>
<br>
<table align="center">
<tr><td align="center"><img src="docs/apresentacao/florescimento.jpg" alt="Florescimento" width="420"><br><sub>Florescimento</sub></td></tr>
</table>
</details>

---

## Ver o projeto

Você pode abrir o `index.html` diretamente no navegador ou usar uma extensão de pré-visualização no VS Code. Para editar e acompanhar as mudanças, abra esta pasta no VS Code e inicie a prévia pelo `index.html`.

## GitHub Pages

O projeto está publicado em [https://livia-garciaa.github.io/LOVES-ME/](https://livia-garciaa.github.io/LOVES-ME/), pela branch `main` e pasta raiz. Não é necessária uma etapa de build.

## ✧ Estrutura do projeto

- `index.html` — estrutura da página e elementos do jogo.
- `style.css` — aparência, cenário, flor e animações.
- `script.js` — pétalas, frases, sons, corações e reinício. O botão de som controla a música e os efeitos.
- `assets/audio/` — música e efeitos sonoros originais, criados por síntese.
- `ferramentas/gerar-audio.py` — recria as quatro faixas, sem dependências externas.
- `assets/images/` — imagem de apoio mantida no projeto.
- `LICENSE` — licença do código-fonte.
- `NOTICE.md` — observações sobre os recursos de mídia.
- `docs/apresentacao/` — imagens e vídeo de apresentação.

## Créditos e licença

O código-fonte está disponibilizado sob a licença MIT, conforme o arquivo `LICENSE`. Essa licença não concede automaticamente direitos sobre músicas, efeitos sonoros, imagens, fontes ou outros materiais de terceiros. Consulte [NOTICE.md](NOTICE.md) para conhecer a origem dos quatro novos áudios e o escopo da licença.

---

Feito como parte do LIMEN — Lab Criativo.

## Testes

Na raiz do projeto, execute `node --test testes/arquivos.cjs` com Node.js instalado. O teste confere os arquivos locais referenciados pelo HTML, IDs duplicados e a sintaxe dos scripts. A experiência visual e as interações ainda devem ser conferidas no navegador.

Essas verificações são executadas automaticamente pelo [GitHub Actions](https://github.com/livia-garciaa/LOVES-ME/actions/workflows/testes.yml).
