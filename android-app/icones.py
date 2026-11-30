# Gera os ícones do app Android a partir de icon.png (cruz da Farmácia Mais Popular).
import os
from PIL import Image
RES = "android/app/src/main/res"
src = Image.open("icon.png").convert("RGBA")
px = src.load()
transp = Image.new("RGBA", src.size)
tp = transp.load()
for x in range(src.size[0]):
    for y in range(src.size[1]):
        r, g, b, a = px[x, y]
        tp[x, y] = (255, 255, 255, 0) if min(r, g, b) > 245 else (r, g, b, a)
dens = {"mdpi": 48, "hdpi": 72, "xhdpi": 96, "xxhdpi": 144, "xxxhdpi": 192}
for d, s in dens.items():
    pasta = f"{RES}/mipmap-{d}"
    os.makedirs(pasta, exist_ok=True)
    leg = Image.new("RGBA", (s, s), (255, 255, 255, 255))
    c = int(s * 0.80)
    leg.alpha_composite(transp.resize((c, c), Image.LANCZOS), ((s - c) // 2, (s - c) // 2))
    leg.convert("RGB").save(f"{pasta}/ic_launcher.png")
    leg.convert("RGB").save(f"{pasta}/ic_launcher_round.png")
    f = int(s * 108 / 48)
    fg = Image.new("RGBA", (f, f), (0, 0, 0, 0))
    c = int(f * 0.58)
    fg.alpha_composite(transp.resize((c, c), Image.LANCZOS), ((f - c) // 2, (f - c) // 2))
    fg.save(f"{pasta}/ic_launcher_foreground.png")
cor = f"{RES}/values/ic_launcher_background.xml"
os.makedirs(os.path.dirname(cor), exist_ok=True)
open(cor, "w").write('<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#FFFFFF</color>\n</resources>\n')
print("ícones gerados")
