"""Daily Treasury/EIA update. Preserve previous series if a source fails or goes backwards."""
import calendar,csv,datetime as dt,json,math,os,re,statistics as st,subprocess,tempfile
from pathlib import Path
US='https://home.treasury.gov/resource-center/data-chart-center/interest-rates/daily-treasury-rates.csv/{0}/all?type=daily_treasury_yield_curve&field_tdr_date_value={0}&page&_format=csv'
ENERGY={'commodity:brent-spot':('RBRTE','Brent'),'commodity:wti':('RWTC','Cushing'),'commodity:gas-spot':('','Henry Hub')}
def curve(day):
    year,month=divmod(day.year*12+day.month-4,12);month+=1
    return dt.date(year,month,min(day.day,calendar.monthrange(year,month)[1]))
def get(url):
    return subprocess.check_output(['curl','-qfsS','--proto','=https','--max-time','16','--max-filesize','6000000',url]).decode('utf-8','replace')
def energy(text,keyword):
    if keyword.lower() not in text.lower():raise ValueError('series')
    rows=[]
    for tr in re.findall(r'<tr[^>]*>(.*?)</tr>',text,re.S|re.I):
        m=re.search(r'(\d{4} [A-Z][a-z]+- *\d+) to ',tr)
        if not m:continue
        day=dt.datetime.strptime(m[1].replace('- ','-'),'%Y %b-%d').date()
        cells=re.findall(r"class=['\"]B3['\"]>([^<]*)<",tr)
        if day.weekday()!=0 or len(cells)>5:raise ValueError('calendar')
        for i,v in enumerate(cells):
            if re.fullmatch(r'[\d.]+',v):rows.append((day+dt.timedelta(days=i),float(v)))
    return rows
def update(old,rows,today):
    if len(rows)<54 or len(dict(rows))!=len(rows):raise ValueError('coverage')
    rows=sorted(rows);end,current=rows[-1];prior=rows[-2][1];cut=curve(end)
    if not 0<=(today-end).days<=12 or end.isoformat()<old['date']:raise ValueError('age')
    if end.isoformat()==old['date'] and current!=old['price']:raise ValueError('revision')
    if abs(current-old['price'])>max(1,abs(old['price'])*.35):raise ValueError('outlier')
    points=[v for d,v in rows if d>cut];week=[v for d,v in rows if d>end-dt.timedelta(days=7)]
    if not 54<=len(points)<=69 or len(week)<3 or not all(math.isfinite(x) and x>0 for x in points):raise ValueError('invalid values')
    lo=min(points);hi=max(points);y=lambda v:round(36-32*(v-lo)/(hi-lo),2) if hi!=lo else 20
    avg=[st.mean(s) for s in (points,week)]
    return dict(old,date=str(end),price=current,prior=prior,avg=[round(v,2) for v in avg],lines=list(map(y,avg)),path=' '.join(f'{round(j*110/(len(points)-1),2)},{y(v)}' for j,v in enumerate(points)))
def collect(old,fetch=get):
    today=dt.datetime.now(dt.timezone.utc).date();new=[];errors=[]
    failures=(ValueError,KeyError,TypeError,OverflowError,subprocess.SubprocessError,csv.Error)
    try:
        treasury=[]
        for year in range(curve(today-dt.timedelta(days=12)).year,today.year+1):
            treasury.extend(csv.DictReader(fetch(US.format(year)).splitlines()))
        for row in old:
            if row['unit']!='%':continue
            col=row['name'].replace('년물',' Yr')
            rows=[(dt.datetime.strptime(x['Date'],'%m/%d/%Y').date(),float(x[col])) for x in treasury if x[col]]
            item=update(row,rows,today);item['source']=re.sub(r'field_tdr_date_value=\d{4}', 'field_tdr_date_value='+item['date'][:4],item['source']);new.append(item)
        if len(new)!=6 or len({q['date'] for q in new})!=1:raise ValueError('curve')
    except failures:
        new=[x for x in old if x['unit']=='%'];errors.append('treasury')
    for row in old:
        if row['unit']=='%':continue
        code,key=ENERGY[row['id']];url='https://www.eia.gov/dnav/'+('pet/hist/'+code+'D.htm' if code else 'ng/hist/rngwhhdD.htm')
        try:new.append(update(row,energy(fetch(url),key),today))
        except failures as e:errors.append(row['id']);new.append(row)
    return [x if x['date']>y['date'] else y for x,y in zip(new,old)]

import base64
DAILY=re.compile(rb'<meta name="sp-daily" content="([A-Za-z0-9+/=]{1,30000})">')
def refresh(page,fetch=get):
    found=DAILY.findall(page)
    if not found:return page
    if len(found)!=1:raise ValueError('duplicate')
    old=json.loads(base64.b64decode(found[0],validate=True))
    if len(old)!=9 or [x['unit'] for x in old[:6]]!=['%']*6 or set(x['id'] for x in old[6:])!=set(ENERGY):raise ValueError('group')
    rows=collect(old,fetch)
    if old==rows:return page
    if len(rows)!=9 or any(x['id']!=y['id'] for x,y in zip(rows,old)) or len(set(x['date'] for x in rows[:6]))!=1:raise ValueError('series')
    payload=base64.b64encode(json.dumps(rows,separators=(',',':'),allow_nan=False).encode())
    if len(payload)>30000:raise ValueError('size')
    a,b=DAILY.search(page).span(1)
    return page[:a]+payload+page[b:]
