# Referencia: fórmula sin redondeo (peso vs volumen/4000). La cotización real se probó en la tienda: ver CARGA-Y-PRUEBAS.md
# Cotización estándar: Jumpseller suma pesos y volúmenes; Bluexpress cobra max(peso, vol/4000)
P = {
 'b250': (0.30, 20*15*6), 'b500': (0.55, 20*15*6), 'b1k': (1.05, 20*15*6),
 'g200': (0.25, 20*15*6), 'g400': (0.55, 20*15*6),
 'aero': (0.6, 20*20*10), 'kit': (1.2, 20*20*10), 'fa': (0.1, 20*20*10), 'fc': (0.4, 20*20*10),
 'fv100': (0.2, 20*20*10), 'fv50': (0.1, 20*20*10),
}
def talla(kg):
    return 'XS' if kg <= 0.5 else 'S' if kg <= 3 else 'M' if kg <= 6 else 'L' if kg <= 20 else 'fuera'
def q(items):
    w = sum(P[k][0]*n for k, n in items); v = sum(P[k][1]*n for k, n in items)
    b = max(w, v/4000); return round(w,2), round(v/4000,2), round(b,2), talla(b)
cases = {
 '1x250': [('b250',1)], '1x500': [('b500',1)], '1x1k': [('b1k',1)], 'g200': [('g200',1)], 'g400': [('g400',1)],
 'fv50 solo': [('fv50',1)], 'aero solo': [('aero',1)], 'kit solo': [('kit',1)],
 '2x250': [('b250',2)], '6x250': [('b250',6)], '7x250': [('b250',7)],
 '2x1k': [('b1k',2)], '3x1k': [('b1k',3)], '5x1k': [('b1k',5)], '6x1k': [('b1k',6)], '19x1k': [('b1k',19)],
 'kit+1x250': [('kit',1),('b250',1)], 'aero+fa+2x250': [('aero',1),('fa',1),('b250',2)],
 'kit+fv100+1x1k': [('kit',1),('fv100',1),('b1k',1)], 'aero+kit+1x1k': [('aero',1),('kit',1),('b1k',1)],
 'aisen 3x1k+1x500+3x250': [('b1k',3),('b500',1),('b250',3)],
}
for n, c in cases.items(): print(f'{n:28s} peso {q(c)[0]:>5} vol {q(c)[1]:>5} cobra {q(c)[2]:>5} -> {q(c)[3]}')
