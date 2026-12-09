#!/usr/bin/env python3
"""Instagram Reel yayınlayıcı (Instagram API with Instagram Login, resmi Meta API).

GitHub Actions'ta çalışır (.github/workflows/instagram-reel.yml). Bilgisayar gerekmez.
pazarlama/reels/yayin/ altındaki her <ad>.json için (yanında <ad>.mp4 olmalı):
  {"video": "reel03.mp4", "aciklama": "...", "deneme": false}
<ad>.sonuc.json yoksa yayınlar ve sonucu <ad>.sonuc.json'a yazar (tekrar yayınlamaz).
"deneme": true ise sadece Instagram konteyneri hazırlanır (anahtar ve video kontrolü), PAYLAŞILMAZ.

Ortam: IG_TOKEN, IG_USER_ID (GitHub Secrets), REPO (sahip/ad), SHA (commit).
"""
import glob, json, os, sys, time, urllib.parse, urllib.request, urllib.error

API = 'https://graph.instagram.com/v21.0'
KLASOR = os.path.dirname(os.path.abspath(__file__))
TOKEN, KULLANICI = os.environ.get('IG_TOKEN', '').strip(), os.environ.get('IG_USER_ID', '').strip()
REPO, SHA = os.environ.get('REPO', ''), os.environ.get('SHA', 'main')


def istek(yol, veri=None, yontem='GET'):
    url = f'{API}/{yol}'
    params = dict(veri or {}); params['access_token'] = TOKEN
    kod = urllib.parse.urlencode(params)
    if yontem == 'GET':
        req = urllib.request.Request(f'{url}?{kod}')
    else:
        req = urllib.request.Request(url, data=kod.encode(), method='POST')
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            return json.loads(r.read().decode())
    except urllib.error.HTTPError as e:
        govde = e.read().decode(errors='replace')
        raise RuntimeError(f'HTTP {e.code} {yol}: {govde[:600]}')


def erisilebilir(url):
    try:
        with urllib.request.urlopen(urllib.request.Request(url, method='HEAD'), timeout=30) as r:
            return r.status == 200 and int(r.headers.get('Content-Length', '0')) > 100000
    except Exception:
        return False


def video_url(dosya):
    yol = f'pazarlama/reels/yayin/{dosya}'
    # 1) Kendi sitemiz (GitHub Pages, doğru video/mp4 tipi) 2) GitHub raw (sabit commit)
    adaylar = [f'https://ehliyetbende.com/{yol}', f'https://raw.githubusercontent.com/{REPO}/{SHA}/{yol}']
    for deneme in range(20):  # Pages yayına çıkana kadar en fazla ~5 dk bekle
        if erisilebilir(adaylar[0]):
            return adaylar[0]
        if deneme >= 3 and erisilebilir(adaylar[1]):
            return adaylar[1]
        time.sleep(15)
    raise RuntimeError(f'Video herkese açık adreste bulunamadı: {adaylar}')


def yayinla(ad, is_):
    url = video_url(is_['video'])
    print(f'[{ad}] video: {url}')
    kap = istek(f'{KULLANICI}/media', {'media_type': 'REELS', 'video_url': url, 'caption': is_.get('aciklama', ''), 'share_to_feed': 'true'}, 'POST')
    kid = kap['id']; print(f'[{ad}] konteyner: {kid}')
    for _ in range(60):  # Instagram videoyu işlerken bekle (en fazla ~10 dk)
        d = istek(kid, {'fields': 'status_code,status'})
        print(f'[{ad}] durum: {d.get("status_code")}')
        if d.get('status_code') == 'FINISHED':
            break
        if d.get('status_code') in ('ERROR', 'EXPIRED'):
            raise RuntimeError(f'Instagram videoyu işleyemedi: {d}')
        time.sleep(10)
    else:
        raise RuntimeError('Instagram işleme zaman aşımı')
    if is_.get('deneme'):
        return {'durum': 'deneme_basarili', 'konteyner': kid, 'video_url': url, 'not': 'Paylaşılmadı (deneme modu)'}
    yay = istek(f'{KULLANICI}/media_publish', {'creation_id': kid}, 'POST')
    mid = yay['id']
    try:
        link = istek(mid, {'fields': 'permalink'}).get('permalink')
    except Exception:
        link = None
    return {'durum': 'paylasildi', 'medya_id': mid, 'permalink': link, 'video_url': url}


def main():
    if not TOKEN or not KULLANICI:
        print('IG_TOKEN / IG_USER_ID GitHub Secrets ayarlı değil.'); sys.exit(1)
    hata = False
    for f in sorted(glob.glob(os.path.join(KLASOR, '*.json'))):
        if f.endswith('.sonuc.json'):
            continue
        ad = os.path.basename(f)[:-5]; sonuc_yol = os.path.join(KLASOR, f'{ad}.sonuc.json')
        if os.path.exists(sonuc_yol):
            onceki = json.load(open(sonuc_yol, encoding='utf-8'))
            if onceki.get('durum') == 'paylasildi':
                continue  # asla iki kez paylaşma
        is_ = json.load(open(f, encoding='utf-8'))
        if os.path.exists(sonuc_yol) and json.load(open(sonuc_yol, encoding='utf-8')).get('durum') == 'deneme_basarili' and is_.get('deneme'):
            continue
        try:
            s = yayinla(ad, is_)
        except Exception as e:
            s = {'durum': 'hata', 'hata': str(e)[:1500]}; hata = True
        s['zaman'] = time.strftime('%Y-%m-%dT%H:%M:%SZ', time.gmtime())
        json.dump(s, open(sonuc_yol, 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
        print(f'[{ad}] sonuç: {s}')
    sys.exit(1 if hata else 0)


if __name__ == '__main__':
    main()
