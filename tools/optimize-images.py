"""Converte fotos para WebP no tamanho certo do site.

Uso:
    python tools/optimize-images.py foto.jpg [foto2.png ...]

Gera, ao lado do original:
    foto-1600.webp  (até 1600 px de largura — imagem de destaque/hero)
    foto-800.webp   (até 800 px — cards e seções)

Depois use no HTML:

    <img src="assets/img/foto-800.webp"
         alt="Descrição real da cena"
         width="800" height="600"
         loading="lazy" decoding="async">

Regras:
- sempre preencher alt;
- informar width e height (evita layout shift);
- primeira imagem visível pode usar fetchpriority="high" no lugar de loading="lazy";
- fotos de crianças exigem autorização escrita do responsável.
"""
import sys
from pathlib import Path

try:
    from PIL import Image
except ImportError:
    sys.exit("Instale o Pillow: python -m pip install pillow")


def convert(path: Path) -> None:
    with Image.open(path) as img:
        img = img.convert("RGB")
        for width in (1600, 800):
            if img.width <= width and width == 1600:
                resized = img
            else:
                height = round(img.height * width / img.width)
                resized = img.resize((width, height), Image.LANCZOS)
            out = path.with_name(f"{path.stem}-{width}.webp")
            resized.save(out, "WEBP", quality=78, method=6)
            print(f"{out.name}: {resized.width}x{resized.height} — {out.stat().st_size // 1024} KB")


if __name__ == "__main__":
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    for arg in sys.argv[1:]:
        convert(Path(arg))
