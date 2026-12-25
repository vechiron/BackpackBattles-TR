// Pencere ile kurulum aracının (override-kur.mjs) arasındaki bağ. Pencerenin beklediği satırlar:
//   ADIM <günlüğe yazılacak söz> · ILERLEME <şimdi> <hedef> <saniye> · en sonda JSON {…}
//   node tools/pencere-kur.mjs durum|kur|geri-al --oyun <klasör> --json [--ayar-kok <klasör>] [--hesap <no|yok>]
// --ayar-kok ve --hesap yalnızca sınama içindir (kopya oyun gerçek dil ayarına dokunmasın).
// Durumlar: yol · yabanci (override.cfg bizim değil) · ozgun · kurulu · dil (kurulu, oyunda başka dil seçili) ·
// guncellendi (oyunun metinleri kurulumdan beri değişmiş) · eksik (kurulu dosya silinmiş)
// Çıkış: 0 iş oldu · 1 olmadı (nedeni JSON'da "hata").
import { closeSync, existsSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pckAc } from './godot-ceviri.mjs';
import { oyunAcikMi } from './pck-yama.mjs';
import { oyunMu, OYUN_PCK } from './paket-kur.mjs';
import { ayarDosyalari, dilOku, engelBul, izFarki, kayitOku, oyunIzi, AYAR_KOK } from './override-kur.mjs';

const BURASI = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const sec = (ad) => { const i = args.indexOf(ad); return i >= 0 ? args[i + 1] : undefined; };
const komut = args[0], oyun = path.resolve(sec('--oyun') || '.');
const ayarKok = sec('--ayar-kok') ? path.resolve(sec('--ayar-kok')) : AYAR_KOK;
const yaz = (s) => process.stdout.write(s + '\n');
const adim = (s) => yaz('ADIM ' + s), ilerle = (a, b, sn) => yaz(`ILERLEME ${a} ${b} ${sn}`);
const bitir = (o, kod = 0) => { yaz('JSON ' + JSON.stringify(o)); process.exitCode = kod; };
const ozet = (y) => createHash('sha256').update(readFileSync(y)).digest('hex');

const ACIKLAMA = {
  yol: "Bu klasörde Backpack Battles yok. Göz At ile BackpackBattles.exe'nin bulunduğu klasörü seçin.",
  yabanci: 'Oyun klasöründe başka bir yamanın dosyaları var. Önce onu kaldırın: üstüne yazılmaz.',
  ozgun: "Oyun hazır. Kur'a basın, oyun Türkçe açılsın.",
  kurulu: 'Oyunu açabilirsiniz, Türkçe açılır.',
  dil: "Türkçe kurulu ama oyunda başka bir dil seçili. Türkçeye dönmek için Kur'a basın.",
  guncellendi: "Oyunun metinleri değişmiş. Türkçeyi yeni sürüme taşımak için Kur'a basın.",
  eksik: "Türkçenin bazı dosyaları silinmiş. Yerine koymak için Kur'a basın.",
};

function durum() {
  const son = (d, ek = {}) => ({ tamam: true, durum: d, aciklama: ACIKLAMA[d], oyunAcik: oyunAcikMi() ? ['BackpackBattles.exe'] : [], ...ek });
  if (!oyunMu(oyun)) return son('yol');
  const kayit = kayitOku(oyun);
  if (engelBul(oyun).length) return son('yabanci');
  if (!kayit) return son('ozgun');
  const ek = { tarih: kayit.tarih };
  if (kayit.dosyalar.some((d) => { const y = path.join(oyun, ...d.yol.split('/')); return !existsSync(y) || ozet(y) !== d.sha256; })) return son('eksik', ek);
  const p = pckAc(path.join(oyun, OYUN_PCK));
  let fark; try { fark = izFarki(kayit.oyun, oyunIzi(p)); } finally { closeSync(p.fd); }
  if (fark === null || fark.length) return son('guncellendi', ek);
  const diller = ayarDosyalari(ayarKok).map((y) => { try { return dilOku(readFileSync(typeof y === 'string' ? y : y.yol, 'utf8')); } catch { return null; } });
  if (diller.length && !diller.includes('"tr"')) return son('dil', ek);
  return son('kurulu', ek);
}

// override-kur'un teknik çıktısı günlüğe girmez; yalnızca hata çıkarsa nedeni oradan alınır
function kos(liste) {
  return new Promise((bitti) => {
    const p = spawn(process.execPath, [path.join(BURASI, 'override-kur.mjs'), ...liste], { windowsHide: true });
    let c = ''; p.stdout.setEncoding('utf8'); p.stderr.setEncoding('utf8');
    p.stdout.on('data', (s) => { c += s; }); p.stderr.on('data', (s) => { c += s; });
    p.on('error', (e) => bitti({ kod: 1, cikti: e.message })); p.on('close', (kod) => bitti({ kod, cikti: c }));
  });
}
const neden = (c) => [...c.matchAll(/^(?:HATA: |DÜŞTÜ\s+|KALAN:\s*)(.+)$/gm)].map((m) => m[1].trim()).slice(0, 3).join(' · ') || c.trim().split('\n').at(-1) || 'neden bilinmiyor';

async function kur() {
  adim('Oyunun metin tabloları okunuyor …'); ilerle(5, 90, 3);
  const ek = [...(sec('--ayar-kok') ? ['--ayar-kok', ayarKok] : []), ...(sec('--hesap') ? ['--hesap', sec('--hesap')] : [])];
  const r = await kos(['kur', path.join(oyun, OYUN_PCK), path.join(BURASI, '..', 'ceviri', 'tr'), '--kip', 'ayri', '--paket', ...ek]);
  if (r.kod === 4) throw new Error("Oyun bu bilgisayarda hiç açılmamış ve Steam hesabınız bulunamadı. Steam'e girip yeniden deneyin ya da oyunu bir kez açıp kapatın.");
  if (r.kod !== 0) throw new Error('Türkçe kurulamadı, oyun olduğu gibi kaldı. ' + neden(r.cikti));
  const say = [...r.cikti.matchAll(/Türkçe\s+(\d+)\s*\/\s*(\d+) kayıt/g)].reduce((t, m) => t + Number(m[1]), 0);
  adim(`${say.toLocaleString('tr-TR')} metin Türkçe yazıldı, dosyalar denetlendi.`); ilerle(100, 100, 1);
  return 'Türkçe kuruldu. Oyunu açabilirsiniz.';
}

async function geriAl() {
  if (!kayitOku(oyun)) return 'Türkçe zaten kurulu değil.';
  adim('Türkçe dosyalar siliniyor, dil ayarı geri alınıyor …'); ilerle(10, 90, 3);
  const r = await kos(['geri', path.join(oyun, OYUN_PCK)]);
  if (r.kod !== 0) throw new Error('Türkçe tam kaldırılamadı. ' + neden(r.cikti));
  ilerle(100, 100, 1);
  return 'Türkçe kaldırıldı. Oyun eski dilinde açılır.';
}

try {
  if (komut === 'durum') bitir(durum());
  else if (komut === 'kur' || komut === 'geri-al') {
    if (!oyunMu(oyun)) throw new Error(ACIKLAMA.yol);
    if (oyunAcikMi()) throw new Error('Oyun açık. Önce oyunu kapatın.');
    if (engelBul(oyun).length) throw new Error(ACIKLAMA.yabanci);
    bitir({ tamam: true, mesaj: await (komut === 'kur' ? kur() : geriAl()) });
  } else throw new Error('kullanım: pencere-kur.mjs durum|kur|geri-al --oyun <klasör> --json');
} catch (e) { bitir({ tamam: false, hata: e.message }, 1); }
