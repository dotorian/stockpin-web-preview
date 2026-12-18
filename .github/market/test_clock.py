from clock50 import APP,SHELL,build,decode,validate,revision
import sys
if not __debug__:raise RuntimeError('checks disabled')
p,s=APP.read_bytes(),SHELL.read_bytes()
old=decode(p)
def down(*a):raise ValueError('offline')
assert build(p,s,down)==(p,s)
for field,bad in [('price',-1),('price',float('nan')),('provider','unknown'),('time',0)]:
 assert build(p,s,lambda key,backup:dict(old[key],**{field:bad}))==(p,s)
assert build(p,s,lambda key,backup:dict(old[key],time=old[key]['time']-1))==(p,s)
try:build(p,s+b'app/index.html?v='+revision(p),down)
except ValueError:pass
else:raise AssertionError('wrong frame count')
print('PASS offline, bad inputs, rollback and duplicate frame')
