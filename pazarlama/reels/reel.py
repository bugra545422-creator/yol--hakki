# EHLİYET BENDE — esprili Reel üretici (çizgi karakterli hoca & öğrenci diyaloğu)
# Kullanım: python3 reel.py bolum.json cikti.mp4
import sys, os, json, math, asyncio, subprocess, glob, wave, random
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

KOK = os.path.dirname(os.path.abspath(__file__))
W, H, FPS = 1080, 1920, 30
TMP = '/tmp/reel_tmp'; os.makedirs(TMP, exist_ok=True)
SES = {'h': 'tr-TR-AhmetNeural', 'o': 'tr-TR-EmelNeural'}
RATE = {'h': '+4%', 'o': '+12%'}
MF = (glob.glob('/usr/share/fonts/truetype/google-fonts/ofl/montserrat/Montserrat[[]wght[]].ttf') or
      glob.glob('/usr/share/fonts/**/Montserrat*.ttf', recursive=True))[0]
_fc = {}
def F(sz, w=800):
    k = (sz, w)
    if k not in _fc:
        f = ImageFont.truetype(MF, sz)
        try: f.set_variation_by_axes([w])
        except Exception: pass
        _fc[k] = f
    return _fc[k]
YEL = (255, 200, 40); RED = (225, 45, 55); DARK = (18, 20, 26); WHITE = (255, 255, 255)

# ---------- TTS ----------
def tts_hepsi(satirlar):
    try:
        import certifi; certifi.where = lambda: os.path.expanduser('~/.ccr/ca-bundle.crt') if os.path.exists(os.path.expanduser('~/.ccr/ca-bundle.crt')) else certifi.__dict__.get('_orig', '')
    except Exception: pass
    import edge_tts
    async def bir(i, s):
        f = f'{TMP}/l{i}.mp3'; kel = []
        for k in range(4):
            try:
                c = edge_tts.Communicate(s['t'], SES[s['k']], rate=RATE[s['k']], boundary='WordBoundary')
                kel = []
                with open(f, 'wb') as fo:
                    async def akis():
                        async for ch in c.stream():
                            if ch['type'] == 'audio': fo.write(ch['data'])
                            elif ch['type'] == 'WordBoundary':
                                kel.append((ch['offset'] / 1e7, (ch['offset'] + ch['duration']) / 1e7, ch['text']))
                    await asyncio.wait_for(akis(), 30)
                break
            except Exception as e:
                await asyncio.sleep(2)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f, '-ar', '44100', '-ac', '1', f'{TMP}/l{i}.wav'], check=True)
        return kel
    async def m():
        return await asyncio.gather(*[bir(i, s) for i, s in enumerate(satirlar) if s['t'].strip('. ')])
    sonuc = asyncio.run(m()); out = []; j = 0
    for i, s in enumerate(satirlar):
        if s['t'].strip('. '): out.append(sonuc[j]); j += 1
        else: out.append(None)
    return out

def wav_oku(p):
    with wave.open(p) as w: a = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
    return a

# ---------- Karakter çizimi ----------
def karakter(d, cx, cy, s, tip, agiz, goz, kizgin=0.0, kirmizi=0.0):
    """cx,cy: baş merkezi; s: ölçek; agiz 0..1; goz 0..1 (1 açık)"""
    if tip == 'h':
        ten = (233, 190, 150); gomlek = (70, 90, 120); kravat = (190, 40, 50)
    else:
        ten = (245, 205, 170); gomlek = (240, 120, 150); kravat = None
    if kirmizi > 0:
        ten = tuple(int(c * (1 - kirmizi) + r * kirmizi) for c, r in zip(ten, (235, 80, 70)))
    S = lambda v: v * s
    # gövde
    d.rounded_rectangle([cx - S(170), cy + S(150), cx + S(170), cy + S(520)], int(S(90)), fill=gomlek)
    d.rectangle([cx - S(38), cy + S(95), cx + S(38), cy + S(175)], fill=tuple(int(c * 0.92) for c in ten))
    if kravat:
        d.polygon([(cx - S(40), cy + S(150)), (cx + S(40), cy + S(150)), (cx, cy + S(215))], fill=(235, 235, 240))
        d.polygon([(cx - S(16), cy + S(178)), (cx + S(16), cy + S(178)), (cx + S(24), cy + S(330)), (cx, cy + S(360)), (cx - S(24), cy + S(330))], fill=kravat)
    # emniyet kemeri
    d.line([(cx - S(150), cy + S(190)), (cx + S(130), cy + S(500))], fill=(40, 40, 45), width=int(S(34)))
    # saç arka (öğrenci uzun saç)
    if tip == 'o':
        d.ellipse([cx - S(175), cy - S(185), cx + S(175), cy + S(60)], fill=(95, 55, 30))
        d.rounded_rectangle([cx - S(178), cy - S(60), cx - S(95), cy + S(270)], int(S(40)), fill=(95, 55, 30))
        d.rounded_rectangle([cx + S(95), cy - S(60), cx + S(178), cy + S(270)], int(S(40)), fill=(95, 55, 30))
    # kulaklar
    d.ellipse([cx - S(158), cy - S(20), cx - S(118), cy + S(50)], fill=ten)
    d.ellipse([cx + S(118), cy - S(20), cx + S(158), cy + S(50)], fill=ten)
    # baş
    d.ellipse([cx - S(140), cy - S(165), cx + S(140), cy + S(135)], fill=ten)
    # saç
    if tip == 'h':
        g = (150, 150, 155)
        d.chord([cx - S(145), cy - S(120), cx - S(70), cy + S(40)], 90, 270, fill=g)
        d.chord([cx + S(70), cy - S(120), cx + S(145), cy + S(40)], 270, 90, fill=g)
        d.ellipse([cx - S(40), cy - S(172), cx + S(10), cy - S(150)], fill=g)  # tek tel saç :)
    else:
        sc = (95, 55, 30)
        d.chord([cx - S(150), cy - S(185), cx + S(150), cy + S(10)], 180, 360, fill=sc)
        d.polygon([(cx - S(150), cy - S(80)), (cx - S(40), cy - S(80)), (cx - S(120), cy + S(20))], fill=sc)
        d.ellipse([cx + S(95), cy - S(150), cx + S(165), cy - S(80)], fill=(240, 80, 120))  # toka
    # kaşlar
    ey = cy - S(30); kc = (60, 45, 35) if tip == 'o' else (110, 105, 100)
    for sg in (-1, 1):
        x0 = cx + sg * S(30); x1 = cx + sg * S(95)
        y_ic = ey - S(50) + S(22) * kizgin; y_dis = ey - S(55) - S(8) * kizgin
        d.line([(x0, y_ic), (x1, y_dis)], fill=kc, width=int(S(13)))
    # gözler
    for sg in (-1, 1):
        gx = cx + sg * S(60)
        if goz > 0.2:
            h = S(30) * goz
            d.ellipse([gx - S(26), ey - h, gx + S(26), ey + h], fill=WHITE)
            d.ellipse([gx - S(13), ey - min(h, S(14)), gx + S(13), ey + min(h, S(14))], fill=(35, 30, 30))
        else:
            d.line([(gx - S(24), ey), (gx + S(24), ey)], fill=(35, 30, 30), width=int(S(7)))
    # gözlük (hoca)
    if tip == 'h':
        for sg in (-1, 1):
            gx = cx + sg * S(60)
            d.rounded_rectangle([gx - S(44), ey - S(36), gx + S(44), ey + S(36)], int(S(14)), outline=(30, 30, 30), width=int(S(8)))
        d.line([(cx - S(16), ey - S(6)), (cx + S(16), ey - S(6))], fill=(30, 30, 30), width=int(S(8)))
    # yanaklar
    d.ellipse([cx - S(115), cy + S(20), cx - S(70), cy + S(50)], fill=tuple(min(255, int(c * 1.0)) for c in (240, 150, 140)))
    d.ellipse([cx + S(70), cy + S(20), cx + S(115), cy + S(50)], fill=(240, 150, 140))
    # burun
    d.ellipse([cx - S(14), cy + S(5), cx + S(14), cy + S(30)], fill=tuple(int(c * 0.9) for c in ten))
    # ağız
    my = cy + S(72); ah = S(6) + S(44) * agiz; aw = S(40) + S(12) * agiz
    if agiz > 0.05:
        d.ellipse([cx - aw, my - ah / 2, cx + aw, my + ah / 2], fill=(120, 30, 40))
        d.ellipse([cx - aw * 0.55, my, cx + aw * 0.55, my + ah / 2], fill=(220, 90, 100))
    else:
        if kizgin > 0.5: d.arc([cx - S(36), my - S(4), cx + S(36), my + S(30)], 200, 340, fill=(90, 30, 35), width=int(S(8)))
        else: d.arc([cx - S(36), my - S(26), cx + S(36), my + S(10)], 20, 160, fill=(90, 30, 35), width=int(S(8)))
    # bıyık (hoca)
    if tip == 'h':
        d.chord([cx - S(62), cy + S(28), cx + S(62), cy + S(70)], 180, 360, fill=(120, 115, 110))

# ---------- Sahne ----------
def yazi_kutu(d, txt, f, y, fg, bg, padx=30, pady=16, rad=22):
    tw = d.textlength(txt, font=f); bb = f.getbbox('ÇĞİŞÖÜg'); h = bb[3] - bb[1]
    d.rounded_rectangle([W / 2 - tw / 2 - padx, y - pady, W / 2 + tw / 2 + padx, y + h + pady], rad, fill=bg)
    d.text((W / 2 - tw / 2, y - bb[1]), txt, font=f, fill=fg)

def kelime_satirlari(d, kelimeler, f, mx):
    satir = []; cur = []; cw = 0; sp = d.textlength(' ', font=f)
    for i, k in enumerate(kelimeler):
        kw = d.textlength(k, font=f)
        if cur and cw + sp + kw > mx: satir.append(cur); cur = []; cw = 0
        cur.append((i, k, kw)); cw += (sp if len(cur) > 1 else 0) + kw
    if cur: satir.append(cur)
    return satir

def ses_efekti(tur, sr=44100):
    if tur == 'boom':
        t = np.arange(int(sr * 0.9)) / sr
        f = 120 * np.exp(-t * 3) + 40
        return 0.9 * np.sin(2 * np.pi * np.cumsum(f) / sr) * np.exp(-t * 3.5)
    if tur == 'ding':
        t = np.arange(int(sr * 0.6)) / sr
        return 0.35 * (np.sin(2 * np.pi * 1320 * t) + 0.5 * np.sin(2 * np.pi * 1980 * t)) * np.exp(-t * 6)
    if tur == 'whoosh':
        n = int(sr * 0.35); t = np.arange(n) / sr
        return 0.25 * np.random.randn(n) * np.sin(np.pi * t / t[-1]) ** 2
    return np.zeros(1)

def uret(spec, cikti):
    satirlar = spec['satirlar']
    kel = tts_hepsi(satirlar)
    sr = 44100
    # zaman çizelgesi
    # "acilis": soğuk açılış (en komik an + dev soru, ilk saniyelerde dikkat çekmek için)
    # {"video_t": 5.0, "sure": 1.8, "x": 0.5, "yazi": ["BU FRENE", "KİM BASTI?"]}
    ac = spec.get('acilis'); O = float(ac.get('sure', 1.8)) if ac else 0.0
    t = 0.35 + O; plan = []
    for i, s in enumerate(satirlar):
        if kel[i] is None:
            dur = s.get('sure', 1.2); a = np.zeros(int(sr * dur))
        else:
            a = wav_oku(f'{TMP}/l{i}.wav'); dur = len(a) / sr
        plan.append(dict(i=i, k=s['k'], t0=t, t1=t + dur, a=a, kel=kel[i], s=s))
        t += dur + s.get('ara', 0.18)
    son_kart = 2.6
    toplam = t + son_kart
    N = int(toplam * FPS)
    # ses miksi
    mix = np.zeros(int(toplam * sr) + sr)
    efektler = []
    for p in plan:
        st = int(p['t0'] * sr); mix[st:st + len(p['a'])] += p['a'] * 0.95
        fx = p['s'].get('fx')
        if fx in ('boom', 'shake'): efektler.append((p['t0'], 'boom'))
        if fx == 'ding': efektler.append((p['t0'], 'ding'))
    efektler.append((O, 'whoosh')); efektler.append((t, 'ding'))
    if ac: efektler.append((0.05, 'boom')); efektler.append((0.75, 'boom'))
    for et, tur in efektler:
        e = ses_efekti(tur); st = int(et * sr); mix[st:st + len(e)] += e[:len(mix) - st]
    # müzik
    muz = spec.get('muzik') or os.path.join(KOK, 'muzik.mp3')
    if os.path.exists(muz):
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-stream_loop', '-1', '-i', muz, '-t', str(toplam + 1), '-ar', str(sr), '-ac', '1', f'{TMP}/m.wav'], check=True)
        m = wav_oku(f'{TMP}/m.wav')[:len(mix)]
        env = np.ones(len(m)) * 0.22
        for p in plan:  # konuşurken müziği kıs
            env[int(p['t0'] * sr):int(p['t1'] * sr)] = 0.11
        env = np.convolve(env, np.ones(2000) / 2000, mode='same')
        fo = int(1.2 * sr); env[-fo:] *= np.linspace(1, 0, fo)
        mix[:len(m)] += m * env[:len(m)]
    mix = np.clip(mix / max(1.0, np.abs(mix).max() / 0.95), -1, 1)
    with wave.open(f'{TMP}/mix.wav', 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((mix * 32767).astype(np.int16).tobytes())
    # genlik zarfı (ağız animasyonu)
    def genlik(p, tt):
        if p['kel'] is None: return 0
        j = int((tt - p['t0']) * sr); seg = p['a'][max(0, j - 700):j + 700]
        return float(min(1, np.sqrt(np.mean(seg ** 2)) * 9)) if len(seg) else 0
    # arka plan videosu
    # "video": arkaplan/<ad>.mp4 gibi KOK'e göre yol ya da tam yol; konuya uygun sahneyi seç (bkz. bolumler.md)
    DIK = bool(spec.get('dikey') or spec.get('sahne'))
    if spec.get('sahne'):  # özel 3D sahneyi konuşma zamanlarıyla birlikte (ağız, kesmeler, olaylar eş zamanlı) dikey render et
        kon = [dict(k=p['k'], t0=round(p['t0'] - O, 3), t1=round(p['t1'] - O, 3), sessiz=p['kel'] is None) for p in plan]
        json.dump(kon, open(f'{TMP}/konusma.json', 'w'))
        spec['video'] = f"arkaplan/{spec['sahne']}.mp4"
        cik = os.path.join(KOK, spec['video'])
        if not os.environ.get('SAHNE_ATLA'): subprocess.run(['node', os.path.join(KOK, 'sahneler', 'sahne_kaydet.js'), spec['sahne'], cik, f'{toplam - O + 0.4:.2f}', '24'],
                       check=True, env=dict(os.environ, DIKEY='1', KONUSMA=f'{TMP}/konusma.json'))
    vid = spec.get('video') or 'surus1.mp4'
    if not os.path.isabs(vid): vid = os.path.join(KOK, vid)
    VH = H if DIK else 800
    try:
        vw, vh = map(int, subprocess.check_output(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', vid]).decode().strip().split(','))
    except Exception:
        vw = vh = 1
    if DIK:
        vfil = f'fps=30,scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H}'
    elif abs(vw / vh - 1) < 0.05:  # kare kaynak (surus1.mp4): eski davranış, üstten kırp
        vfil = f'fps=30,scale={W}:{W},crop={W}:{VH}:0:0'
    else:  # geniş kaynak (uygulama 3D sahnesi): alanı doldur, ortadan kırp
        vfil = f'fps=30,scale={W}:{VH}:force_original_aspect_ratio=increase,crop={W}:{VH}'
    if ac:
        ax = float(ac.get('x', 0.5))
        vt = ac.get('video_t', 0)
        if isinstance(vt, dict):  # {"satir": 0, "uc": "t1", "ofset": -0.65} → konuşma zamanına göre (sahne zamanı)
            vt = plan[vt.get('satir', 0)][vt.get('uc', 't1')] - O + vt.get('ofset', 0)
        ac['video_t'] = max(0, vt)
        src_ac = subprocess.Popen(['ffmpeg', '-v', 'error', '-ss', str(ac.get('video_t', 0)), '-i', vid, '-t', str(O + 0.2), '-vf',
                                   (f'fps=30,scale={W}:{H}' if DIK else f'fps=30,scale=-2:{H},crop={W}:{H}:(iw-{W})*{ax}:0'), '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
    src = subprocess.Popen(['ffmpeg', '-v', 'error', '-stream_loop', '-1', '-i', vid, '-t', str(toplam - O + 0.5), '-vf', vfil, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
    enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-i', f'{TMP}/mix.wav',
                            '-c:v', 'libx264', '-crf', '20', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', cikti], stdin=subprocess.PIPE)
    ikon = Image.open(os.path.join(KOK, 'ikon.png')).convert('RGBA').resize((300, 300))
    im_mask = Image.new('L', (300, 300), 0); ImageDraw.Draw(im_mask).rounded_rectangle([0, 0, 299, 299], 66, fill=255)
    # sabit arka panel (araç içi)
    panel = Image.new('RGB', (W, max(1, H - VH - 160)), (34, 38, 48)); pd = ImageDraw.Draw(panel)
    for y in range(panel.height):
        c = int(34 + 20 * y / panel.height); pd.line([(0, y), (W, y)], fill=(c, c + 4, c + 14))
    pd.rounded_rectangle([40, 120, 500, 900], 80, fill=(55, 60, 72))  # koltuklar
    pd.rounded_rectangle([580, 120, 1040, 900], 80, fill=(55, 60, 72))
    hook = spec.get('kanca', ['SINAV GÜNÜ', 'HERKES BÖYLE'])
    rng = random.Random(7)
    blink_t = {'h': [rng.uniform(0, toplam) for _ in range(6)], 'o': [rng.uniform(0, toplam) for _ in range(6)]}
    fb = W * VH * 3
    for fi in range(N):
        tt = fi / FPS
        if tt < O:  # soğuk açılış karesi
            rawa = src_ac.stdout.read(W * H * 3)
            if len(rawa) < W * H * 3: rawa = rawa + b'\0' * (W * H * 3 - len(rawa))
            im = Image.frombytes('RGB', (W, H), rawa)
            sha = int(22 * math.sin(tt * 90) * max(0, 1 - (tt % 0.7) / 0.35)) if tt < 1.1 else 0
            if sha: im = im.transform((W, H), Image.AFFINE, (1, 0, sha, 0, 1, 0))
            if tt < 0.12: im = Image.blend(im, Image.new('RGB', (W, H), WHITE), 0.6)
            d = ImageDraw.Draw(im)
            d.rectangle([0, 0, W, 560], fill=None)
            yz = ac.get('yazi', hook)
            for li, metin in enumerate(yz[:2]):
                k = min(1, max(0, (tt - 0.05 - li * 0.25) / 0.18))
                if k <= 0: continue
                sz = int(128 * (1.35 - 0.35 * k)); fnt = F(sz, 900)
                while d.textlength(metin, font=fnt) > W - 80 and sz > 60: sz -= 6; fnt = F(sz, 900)
                y = 170 + li * 175
                renk = YEL if li == 0 else WHITE
                d.text((W / 2, y), metin, font=fnt, fill=renk, anchor='mm', stroke_width=12, stroke_fill=DARK)
            if tt > 1.0:
                yazi_kutu(d, 'SONA KADAR İZLE!', F(70, 900), H - 420, WHITE, RED, 40, 22)
            d.rectangle([0, H - 10, int(W * tt / toplam), H], fill=YEL)
            enc.stdin.write(im.tobytes()); continue
        raw = src.stdout.read(fb)
        if len(raw) < fb: raw = raw + b'\0' * (fb - len(raw))
        if tt >= t:  # son kart
            im = Image.new('RGB', (W, H), DARK); d = ImageDraw.Draw(im)
            k = min(1, (tt - t) / 0.25); sc = 0.8 + 0.2 * k
            iw = int(300 * sc); ic = ikon.resize((iw, iw)); mk = im_mask.resize((iw, iw))
            im.paste(ic, ((W - iw) // 2, 430 + (300 - iw) // 2), mk)
            son = spec.get('son', ['Sen de sınava', 'burada hazırlan'])
            d.text((W / 2, 800), son[0], font=F(62, 700), fill=WHITE, anchor='ma')
            d.text((W / 2, 880), son[1], font=F(62, 700), fill=WHITE, anchor='ma')
            d.text((W / 2, 1000), 'EHLİYET BENDE', font=F(98, 900), fill=YEL, anchor='ma')
            yazi_kutu(d, "Google Play'de ÜCRETSİZ", F(54, 800), 1170, DARK, WHITE)
            yazi_kutu(d, 'Takip et, her gün yeni bölüm', F(44, 700), 1330, WHITE, RED)
            enc.stdin.write(im.tobytes()); continue
        aktif = None
        for p in plan:
            if p['t0'] <= tt < p['t1'] + 0.05: aktif = p
        sh = 0; zoom = 1.0
        for p in plan:
            if p['s'].get('fx') in ('shake', 'boom') and p['t0'] <= tt < p['t0'] + 0.5:
                sh = int(18 * math.sin(tt * 95) * (1 - (tt - p['t0']) / 0.5))
            if p['s'].get('fx') == 'zoom' and p['t0'] <= tt < p['t1']:
                zoom = 1 + 0.12 * min(1, (tt - p['t0']) / 0.3)
        im = Image.new('RGB', (W, H), DARK)
        vf = Image.frombytes('RGB', (W, VH), raw)
        if zoom > 1:
            cw, ch = int(W / zoom), int(VH / zoom); vf = vf.crop(((W - cw) // 2, (VH - ch) // 2, (W + cw) // 2, (VH + ch) // 2)).resize((W, VH))
        if DIK:
            im.paste(vf, (sh, 0)); d = ImageDraw.Draw(im)
            karakterler = ()
        else:
            im.paste(vf, (sh, 160))
            im.paste(panel, (sh, 160 + VH))
            d = ImageDraw.Draw(im)
            karakterler = (('o', 270), ('h', 810))
        # karakterler
        for kk, cx in karakterler:
            konusan = aktif is not None and aktif['k'] == kk
            ag = genlik(aktif, tt) if konusan else 0
            bob = math.sin(tt * 6) * 6 * (1 if konusan else 0.3)
            goz = 0.1 if any(b <= tt < b + 0.12 for b in blink_t[kk]) else 1
            kz = 0; kr = 0
            if aktif is not None:
                e = aktif['s'].get('duygu', {})
                if kk in e:
                    if e[kk] == 'kizgin': kz = 1
                    if e[kk] == 'cok_kizgin': kz = 1; kr = 0.45
                    if e[kk] == 'sok': goz = 1.3
            sc = 1.0 + (0.04 if konusan else 0)
            karakter(d, cx + sh, int(160 + VH + 300 + bob), 1.22 * sc, kk, ag, goz, kz, kr)
            ad = 'HOCA' if kk == 'h' else spec.get('ogrenci_ad', 'ÖĞRENCİ')
            if konusan: yazi_kutu(d, ad, F(34, 800), 160 + VH + 40, DARK, YEL, 18, 10, 14) if False else None
            d.text((cx + sh, 160 + VH + 50), ad, font=F(36, 800), fill=(YEL if konusan else (150, 155, 165)), anchor='ma')
        # direksiyon (öğrenci önünde)
        if not DIK: d.arc([270 - 230 + sh, 160 + VH + 600, 270 + 230 + sh, 160 + VH + 1060], 200, 340, fill=(20, 20, 24), width=34)
        # kanca (üst bant)
        d.rectangle([0, 0, W, 160], fill=DARK)
        fh = F(60, 900)
        t1 = hook[0]; t2 = hook[1] if len(hook) > 1 else ''
        w1 = d.textlength(t1, font=fh); w2 = d.textlength(t2, font=fh)
        if w1 + w2 + 60 < W - 40:
            x = (W - (w1 + w2 + 30)) / 2
            d.rounded_rectangle([x - 16, 38, x + w1 + 16, 122], 18, fill=YEL); d.text((x, 44), t1, font=fh, fill=DARK)
            x2 = x + w1 + 30; d.rounded_rectangle([x2 - 16, 38, x2 + w2 + 16, 122], 18, fill=RED); d.text((x2, 44), t2, font=fh, fill=WHITE)
        else:
            fh2 = F(46, 900); d.text((W / 2, 18), t1, font=fh2, fill=YEL, anchor='ma'); d.text((W / 2, 82), t2, font=fh2, fill=WHITE, anchor='ma')
        # altyazı (kelime kelime vurgulu)
        if aktif is not None and aktif['kel']:
            kl = [k[2] for k in aktif['kel']]
            rt = tt - aktif['t0']; ak = -1
            for j, (a0, a1, _) in enumerate(aktif['kel']):
                if rt >= a0: ak = j
            fc = F(64, 900); satir = kelime_satirlari(d, kl, fc, W - 140)
            lh = 84; y0 = (H - 470 - lh * len(satir)) if DIK else (160 + VH - 40 - lh * len(satir))
            if DIK:  # konuşan kişi etiketi
                ad = 'HOCA' if aktif['k'] == 'h' else spec.get('ogrenci_ad', 'ÖĞRENCİ')
                fa = F(44, 900); aw = d.textlength(ad, font=fa)
                d.rounded_rectangle([W / 2 - aw / 2 - 24, y0 - 96, W / 2 + aw / 2 + 24, y0 - 34], 18, fill=(YEL if aktif['k'] == 'h' else (240, 90, 150)))
                d.text((W / 2, y0 - 65), ad, font=fa, fill=DARK, anchor='mm')
            bw = max(sum(x[2] for x in s) + d.textlength(' ', font=fc) * (len(s) - 1) for s in satir)
            d.rounded_rectangle([(W - bw) / 2 - 30, y0 - 18, (W + bw) / 2 + 30, y0 + lh * len(satir) + 6], 26, fill=(0, 0, 0))
            for si, s in enumerate(satir):
                sw = sum(x[2] for x in s) + d.textlength(' ', font=fc) * (len(s) - 1); x = (W - sw) / 2
                for (j, k, kw) in s:
                    renk = YEL if j == ak else (WHITE if j < ak else (170, 170, 175))
                    d.text((x, y0 + si * lh), k, font=fc, fill=renk); x += kw + d.textlength(' ', font=fc)
        elif aktif is not None:
            yazi_kutu(d, aktif['s'].get('ekran', '...'), F(90, 900), (H - 640) if DIK else (160 + VH - 160), WHITE, RED)
        # ilerleme çubuğu
        d.rectangle([0, H - 10, int(W * tt / toplam), H], fill=YEL)
        enc.stdin.write(im.tobytes())
    src.kill()
    if ac: src_ac.kill()
    enc.stdin.close(); enc.wait()
    return toplam

if __name__ == '__main__':
    spec = json.load(open(sys.argv[1]))
    print('sure', uret(spec, sys.argv[2]))
