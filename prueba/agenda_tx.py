"""Agenda pública de Texas. Python 3.11+, sin cuentas ni SDK."""
import hashlib, json, re, subprocess, sys
from datetime import datetime, timezone
from pathlib import Path
from zoneinfo import ZoneInfo

CT = ZoneInfo('America/Chicago')
zones = {'Central Standard Time': CT, 'Eastern Standard Time': ZoneInfo('America/New_York'),
         'Mountain Standard Time': ZoneInfo('America/Denver'), 'America/Chicago': CT}
feeds = {
    'Houston': 'https://outlook.office365.com/owa/calendar/378a27e8d0ee477ebd4c9db5ce3a600f@houstontx.gov/9d0692828d624e8bb74ce935644940f417387657915531835411/calendar.ics',
    'Galveston': 'https://www.galvestontx.gov/common/modules/iCalendar/iCalendar.aspx?catID=26&feed=calendar'
}
out = Path(__file__).with_name('agenda-tx.json')

def clean(raw):
    s = re.sub(r'\\([nN,;\\])', lambda m: ' ' if m[1] in 'nN' else m[1], raw)
    return ' '.join(re.split(r'https?://', s, 1, re.I)[0].split()).strip(' -–—')[:160]

def parse(text, city, today):
    if 'BEGIN:VCALENDAR' not in text or 'END:VCALENDAR' not in text:
        raise ValueError('No se recibió un calendario completo')
    rows = {}
    text = re.sub(r'\r?\n[ \t]', '', text).replace('\r','')
    for block in text.split('BEGIN:VEVENT')[1:]:
        if 'END:VEVENT' not in block:
            raise ValueError('Evento incompleto')
        fields = {}
        for line in block.split('END:VEVENT')[0].split('BEGIN:VALARM')[0].splitlines():
            key, _, val = line.partition(':')
            if key.startswith('DTSTART'):
                dtkey = key
            fields[key.split(';')[0]] = val.strip()
        if fields.get('STATUS','').upper() == 'CANCELLED' or fields.get('CLASS','PUBLIC') != 'PUBLIC':
            continue
        name, venue = (clean(fields.get(k,'')) for k in ('SUMMARY','LOCATION'))
        if not name or not venue or 'DTSTART' not in fields:
            continue
        raw = fields['DTSTART']
        local = datetime.fromisoformat(raw)
        clock = ''
        if 'T' in raw:
            if local.tzinfo is None:
                zone = re.search(r'TZID="?([^";]+)', dtkey)
                if zone and zone[1] not in zones:
                    continue
                local = local.replace(tzinfo=zones[zone[1]] if zone else CT)
            local = local.astimezone(CT)
            clock = local.strftime('%H:%M')
        day = local.date().isoformat()
        if day < today:
            continue
        uid = hashlib.sha256('|'.join((city, day, clock, name.lower(), venue.lower())).encode()).hexdigest()[:20]
        rows[uid] = dict(id='tx-'+uid,nombre=name,recinto=venue,fecha=day,hora_inicio=clock)
    return sorted(rows.values(), key=lambda row:(row['fecha'],row['hora_inicio'],row['nombre']))[:700]

def update():
    stored = json.loads(out.read_text()) if out.exists() else {}
    today = datetime.now(CT).date().isoformat()
    count = 0
    for city, url in feeds.items():
        try:
            data = subprocess.check_output(['curl','--proto','=https','--proto-redir','=https','--max-filesize','8000000',
                                            '-fsSL','--retry','2','--max-time','25',url])
            rows = parse(data.decode('utf-8-sig'),city,today)
            if city=='Houston' and not rows and any(r['fecha']>=today for r in stored.get(city,{}).get('events',[])):
                raise ValueError('El origen devolvió una lista vacía. Revisar el calendario.')
            stored[city] = dict(checked=int(datetime.now(timezone.utc).timestamp()*1000),events=rows)
            print(city, len(rows))
            count += 1
        except Exception as exc:
            print('::warning::'+city+' sin actualizar. Última copia conservada. '+type(exc).__name__,file=sys.stderr)
    if not count:
        raise SystemExit('Ninguna fuente disponible')
    out.write_text(json.dumps(stored, ensure_ascii=False, indent=1)+'\n')

if __name__=='__main__':
    update()
