# peek.py - print markdown images + first chars of a text URL. Usage: peek.py URL
import sys, re, urllib.request
req = urllib.request.Request(sys.argv[1], headers={'User-Agent': 'Mozilla/5.0'})
t = urllib.request.urlopen(req, timeout=40).read().decode('utf-8', 'ignore')
print('LEN', len(t))
for m in re.findall(r'!?\[[^\]]*\]\(([^)\s]+)\)', t)[:20]:
    print('IMG', m)
