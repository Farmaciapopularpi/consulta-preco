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

# Tela de abertura do Android: toda preta e sem imagem (a abertura em vídeo fica no site)
import glob, re
for f in glob.glob(f"{RES}/drawable*/splash.png"):
    Image.new("RGB", Image.open(f).size, (0, 0, 0)).save(f)
os.makedirs(f"{RES}/drawable", exist_ok=True)
open(f"{RES}/drawable/sem_icone.xml", "w").write('<?xml version="1.0" encoding="utf-8"?>\n<shape xmlns:android="http://schemas.android.com/apk/res/android" android:shape="rectangle"><solid android:color="#00000000"/></shape>\n')
st = f"{RES}/values/styles.xml"
if os.path.exists(st):
    x = open(st).read()
    novo = ('\\1\n        <item name="android:background">@drawable/splash</item>\n'
            '        <item name="windowSplashScreenBackground">#000000</item>\n'
            '        <item name="windowSplashScreenAnimatedIcon">@drawable/sem_icone</item>\n'
            '        <item name="postSplashScreenTheme">@style/AppTheme.NoActionBar</item>\n    \\3')
    x = re.sub(r'(<style name="AppTheme\.NoActionBarLaunch"[^>]*>)(.*?)(</style>)', novo, x, flags=re.S)
    open(st, "w").write(x)
    print(x)
print("abertura preta configurada")
