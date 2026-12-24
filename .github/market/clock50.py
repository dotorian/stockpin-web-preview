"""Public display update only. Sources: gold-api.com/faqs, alternative.me/crypto/api/."""
import base64, datetime, hashlib, json, math, pathlib, re, subprocess, sys, time

ROOT = pathlib.Path('local-r316')
APP = ROOT / 'app/index.html'
SHELL = ROOT / 'index.html'
META = re.compile(rb'<meta name="sp-market-v1" content="([A-Za-z0-9+/=]{1,1024})">')
FRAME = re.compile(rb'app/index.html\?v=([0-9a-f]{16})')


def require(ok):
    if not ok:
        raise ValueError('market validation failed')


def get(url):
    raw = subprocess.check_output(['curl', '-qfsS', '--proto', '=https', '--max-time', '14',
                                   '--max-filesize', '16384', url], timeout=18)
    require(len(raw) <= 16384)
    return json.loads(raw)


def quote(symbol, backup=False):
    if backup:
        require(symbol == 'BTC')
        doc = get('https://api.alternative.me/v2/ticker/bitcoin/')
        item = doc['data']['1']
        require(doc['metadata']['error'] is None and item['id'] == 1 and type(item['last_updated']) is int)
        stamp, price, name = item['last_updated'] * 1000, item['quotes']['USD']['price'], 'Alternative.me'
    else:
        item = get('https://api.gold-api.com/price/' + symbol)
        require(item['currency'] == 'USD' and item['updatedAt'].endswith('Z'))
        stamp = int(datetime.datetime.fromisoformat(item['updatedAt'][:-1] + '+00:00').timestamp() * 1000)
        price, name = item['price'], 'Gold API'
    require(item['symbol'] == symbol and item['name'] == {'XAU':'Gold','BTC':'Bitcoin'}[symbol])
    require(-30000 <= time.time()*1000 - stamp <= (900000 if backup else 600000))
    return dict(price=price, time=stamp, provider=name)


def validate(key, q):
    require(set(q) == {'price','time','provider'})
    require(type(q['price']) in (float,int) and 0 < q['price'] < 1e9)
    require(type(q['time']) is int and 0 < q['time'] <= time.time()*1000 + 30000)
    require(q['provider'] == 'Gold API' or (key == 'BTC' and q['provider'] == 'Alternative.me'))


def decode(page):
    raw, = META.findall(page)
    data = json.loads(base64.b64decode(raw, validate=True))
    require(set(data) == {'XAU','BTC'})
    for k,v in data.items(): validate(k,v)
    return data


def advance(old, fetch=quote):
    new = old.copy()
    for symbol in ('XAU','BTC'):
        previous = old[symbol]
        for fallback in ([False,True] if symbol == 'BTC' else [False]):
            try:
                row = fetch(symbol, fallback)
                validate(symbol,row)
                require(row['time'] > previous['time'] or row == previous)
                require(abs(row['price']/previous['price']-1) <= .35)
                new[symbol] = row
                break
            except (KeyError,TypeError,ValueError,AttributeError,OverflowError,subprocess.SubprocessError):
                print(symbol, 'backup' if fallback else 'primary', 'unavailable or declined')
        if symbol == 'XAU' and fetch is quote: time.sleep(1.25)
    return new


def revision(page):return hashlib.sha256(page).hexdigest()[:16].encode()


def build(page,shell,fetch=quote):
    require(FRAME.findall(shell) == [revision(page)])
    old = decode(page)
    new = advance(old, fetch)
    if old == new: return page,shell
    raw = base64.b64encode(json.dumps(new,separators=(',',':'),allow_nan=False).encode())
    a,b = META.search(page).span(1)
    result = page[:a]+raw+page[b:]
    require(decode(result) == new)
    a,b = FRAME.search(shell).span(1)
    outer = shell[:a]+revision(result)+shell[b:]
    require(FRAME.findall(outer) == [revision(result)])
    return result,outer


def main():
    require(not APP.is_symlink() and not SHELL.is_symlink())
    page,shell = APP.read_bytes(),SHELL.read_bytes()
    if sys.argv[1:] == ['verify']:
        require(FRAME.findall(shell) == [revision(page)])
        print('validated',decode(page));return
    require(not sys.argv[1:])
    fresh,outer = build(page,shell)
    if datetime.datetime.now(datetime.timezone.utc).hour in (0,7,14,21) and datetime.datetime.now(datetime.timezone.utc).minute<15:
        try:
            from daily24 import refresh
            updated=refresh(fresh)
            if updated!=fresh:
                require(decode(updated)==decode(fresh))
                a,b=FRAME.search(outer).span(1)
                outer=outer[:a]+revision(updated)+outer[b:]
                fresh=updated
        except Exception as exc:print('daily retained:',type(exc).__name__)
    if fresh == page:
        require(all(time.time()*1000-r['time'] <= 900000 for r in decode(page).values()))
        print('no newer observations');return
    APP.write_bytes(fresh);SHELL.write_bytes(outer)
    print('validated',decode(fresh))

if __name__ == '__main__':main()