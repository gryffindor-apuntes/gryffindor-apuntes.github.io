"""El bucle más caro de js/pincel.js, en WebAssembly: lee la foto de la página, la ilumina y la escribe, punto a punto.
Se escribe aquí abajo en texto WAT (una instrucción por línea) y este programa lo ensambla y lo mete en js/pincel.js.
uso: python herramientas/nucleo.py        (después, subir el ?v= de index.html)"""
import base64,re,struct
from pathlib import Path

WAT = r'''
;; Pinta puntos seguidos de una fila mientras caigan dentro de la hoja; devuelve cuántos ha pintado.
;; d: dónde escribe · n: cuántos como mucho · j, dj: entrada de la tabla y cuánto avanza, con 16 bits de decimales · s, ds: lo mismo, en f32, a lo largo del rodillo
;; (j va en enteros a propósito: convertir de f32 a i32 en cada vuelta obliga a V8 a esperar a la vuelta anterior, y tarda el triple)
;; t: tabla, 32 bytes por entrada (x y xt yt en f32, y la luz r g b a en u16) · nt: entradas · foto, paso: la foto y lo que mide una fila en bytes
;; lim: entre qué valores están u y v (dos v128) · pesos: 16 grupos de pesos para mezclar dos puntos vecinos
(func fila (param d i32) (param n i32) (param j i32) (param dj i32) (param s f32) (param ds f32) (param t i32) (param nt i32) (param foto i32) (param paso i32) (param lim i32) (param pesos i32) (result i32)
(local ini i32) (local fin i32) (local k i32) (local u i32) (local v i32) (local p v128) (local uv v128) (local lo v128) (local hi v128) (local m v128) (local c v128)
local.get d
local.tee ini
local.get n
i32.const 2
i32.shl
i32.add
local.set fin
local.get lim
v128.load 0
local.set lo
local.get lim
v128.load 16
local.set hi
i32.const 4
local.get paso
i32.const 16
i32.shl
i32.or
i32x4.splat
local.set pasos
;; De dos en dos: se calcula dónde cae un punto sí y otro no, y el de en medio es la media
block
  local.get j
  i32.const 16
  i32.shr_s
  local.tee k
  local.get nt
  i32.ge_u
  br_if 0
  local.get t
  local.get k
  i32.const 5
  i32.shl
  i32.add
  local.tee ka
  v128.load 0
    local.tee p
    local.get p
    local.get p
    i8x16.shuffle 8 9 10 11 12 13 14 15 8 9 10 11 12 13 14 15
    local.get s
    f32x4.splat
    f32x4.mul
    f32x4.add
    local.set uv
  local.get uv
    local.get lo
    f32x4.ge
    local.get uv
    local.get hi
    f32x4.le
    v128.and
    i32x4.all_true
    i32.eqz
  br_if 0
  loop
    local.get d
    i32.const 8
    i32.add
    local.get fin
    i32.gt_u
    br_if 1
    local.get j
    local.get dj
    i32.const 1
    i32.shl
    i32.add
    local.tee jb
    i32.const 16
    i32.shr_s
    local.tee k
    local.get nt
    i32.ge_u
    br_if 1
    local.get s
    local.get ds
    local.get ds
    f32.add
    f32.add
    local.set sb
    local.get t
    local.get k
    i32.const 5
    i32.shl
    i32.add
    local.tee kb
    v128.load 0
    local.tee p
    local.get p
    local.get p
    i8x16.shuffle 8 9 10 11 12 13 14 15 8 9 10 11 12 13 14 15
    local.get sb
    f32x4.splat
    f32x4.mul
    f32x4.add
    local.set uvb
    local.get uvb
    local.get lo
    f32x4.ge
    local.get uvb
    local.get hi
    f32x4.le
    v128.and
    i32x4.all_true
    i32.eqz
    br_if 1
    ;; los dos puntos de la foto, juntos: u v u v
    local.get uv
    local.get uv
    local.get uvb
    f32x4.add
    f32.const 0.5
    f32x4.splat
    f32x4.mul
    i8x16.shuffle 0 1 2 3 4 5 6 7 16 17 18 19 20 21 22 23
    i32x4.trunc_sat_f32x4_s
    local.tee e
    ;; r: lo que pasan de su punto, en dieciseisavos · e: en qué byte de la foto empiezan
    i32.const 15
    i32x4.splat
    v128.and
    local.tee r
    local.get r
    i16x8.narrow_i32x4_s
    local.set r
    local.get e
    i32.const 4
    i32x4.shr_s
    local.tee e
    local.get e
    i16x8.narrow_i32x4_s
    local.get pasos
    i32x4.dot_i16x8_s
    local.set e
    ;; cada uno con sus cuatro vecinos: de arriba abajo…
    local.get foto
    local.get e
    i32x4.extract_lane 0
    i32.add
    local.tee u
    v128.load8x8_u 0
    local.tee c
    i32.const 4
    i16x8.shl
    local.get u
    local.get paso
    i32.add
    v128.load8x8_u 0
    local.get c
    i16x8.sub
    local.get r
    local.get r
    i8x16.shuffle 2 3 2 3 2 3 2 3 2 3 2 3 2 3 2 3
    i16x8.mul
    i16x8.add
    local.set m
    local.get foto
    local.get e
    i32x4.extract_lane 1
    i32.add
    local.tee u
    v128.load8x8_u 0
    local.tee c
    i32.const 4
    i16x8.shl
    local.get u
    local.get paso
    i32.add
    v128.load8x8_u 0
    local.get c
    i16x8.sub
    local.get r
    local.get r
    i8x16.shuffle 6 7 6 7 6 7 6 7 6 7 6 7 6 7 6 7
    i16x8.mul
    i16x8.add
    local.set m2
    ;; …y de lado, ya los dos a la vez
    local.get m
    local.get m2
    i8x16.shuffle 0 1 2 3 4 5 6 7 16 17 18 19 20 21 22 23
    local.tee c
    i32.const 4
    i16x8.shl
    local.get m
    local.get m2
    i8x16.shuffle 8 9 10 11 12 13 14 15 24 25 26 27 28 29 30 31
    local.get c
    i16x8.sub
    local.get r
    local.get r
    i8x16.shuffle 0 1 0 1 0 1 0 1 4 5 4 5 4 5 4 5
    i16x8.mul
    i16x8.add
    ;; la luz, sin pasarse de blanco
    i32.const 1
    i16x8.shr_u
    local.get ka
    v128.load64_splat 16
    i16x8.q15mulr_sat_s
    local.tee c
    local.get c
    i8x16.narrow_i16x8_u
    local.set c
    local.get d
    local.get c
    v128.store64_lane 0 0
    local.get d
    i32.const 8
    i32.add
    local.set d
    local.get jb
    local.set j
    local.get sb
    local.set s
    local.get uvb
    local.set uv
    local.get kb
    local.set ka
    br 0
  end
end
;; Los que quedan, de uno en uno
block
loop
  local.get d
  local.get fin
  i32.ge_u
  br_if 1
  local.get j
  i32.const 16
  i32.shr_s
  local.tee k
  local.get nt
  i32.ge_u
  br_if 1
  ;; el punto de la foto: (x + xt·s, y + yt·s)
  local.get t
  local.get k
  i32.const 5
  i32.shl
  i32.add
  local.tee k
  v128.load 0
  local.tee p
  local.get p
  local.get p
  i8x16.shuffle 8 9 10 11 12 13 14 15 8 9 10 11 12 13 14 15
  local.get s
  f32x4.splat
  f32x4.mul
  f32x4.add
  local.tee uv
  local.get lo
  f32x4.ge
  local.get uv
  local.get hi
  f32x4.le
  v128.and
  i32x4.all_true
  i32.eqz
  br_if 1
  local.get uv
  i32x4.trunc_sat_f32x4_s
  local.tee uv
  i32x4.extract_lane 0
  local.set u
  local.get uv
  i32x4.extract_lane 1
  local.set v
  ;; sus cuatro vecinos, mezclados: primero de arriba abajo…
  local.get foto
  local.get v
  i32.const 4
  i32.shr_s
  local.get paso
  i32.mul
  i32.add
  local.get u
  i32.const 4
  i32.shr_s
  i32.const 2
  i32.shl
  i32.add
  local.tee u_
  v128.load64_zero 0
  i16x8.extend_low_i8x16_u
  i32.const 16
  local.get v
  i32.const 15
  i32.and
  local.tee v
  i32.sub
  i16x8.splat
  i16x8.mul
  local.get u_
  local.get paso
  i32.add
  v128.load64_zero 0
  i16x8.extend_low_i8x16_u
  local.get v
  i16x8.splat
  i16x8.mul
  i16x8.add
  ;; …y luego de lado
  local.get pesos
  local.get u
  i32.const 15
  i32.and
  i32.const 4
  i32.shl
  i32.add
  v128.load 0
  i16x8.mul
  local.tee m
  local.get m
  local.get m
  i8x16.shuffle 8 9 10 11 12 13 14 15 8 9 10 11 12 13 14 15
  i16x8.add
  ;; la luz, sin pasarse de blanco
  local.get k
  v128.load64_zero 16
  i32x4.extmul_low_i16x8_u
  i32.const 16
  i32x4.shr_u
  local.tee c
  local.get c
  i16x8.narrow_i32x4_s
  local.tee c
  local.get c
  i8x16.narrow_i16x8_u
  local.set c
  local.get d
  local.get c
  i32x4.extract_lane 0
  i32.store 0
  local.get d
  i32.const 4
  i32.add
  local.set d
  local.get j
  local.get dj
  i32.add
  local.set j
  local.get s
  local.get ds
  f32.add
  local.set s
  br 0
end
end
local.get d
local.get ini
i32.sub
i32.const 2
i32.shr_u
end)
'''.replace('(local c v128)', '(local c v128) (local u_ i32) (local jb i32) (local ka i32) (local kb i32) (local sb f32) (local uvb v128) (local pasos v128) (local e v128) (local r v128) (local m2 v128)')

LLANO = {'block':0x02,'loop':0x03,'if':0x04,'else':0x05,'end':0x0b,'br':0x0c,'br_if':0x0d,'return':0x0f,'local.get':0x20,'local.set':0x21,'local.tee':0x22,'i32.load':0x28,'f32.load':0x2a,'i32.store':0x36,'i32.const':0x41,'f32.const':0x43,
 'i32.eqz':0x45,'i32.eq':0x46,'i32.ne':0x47,'i32.lt_s':0x48,'i32.lt_u':0x49,'i32.gt_s':0x4a,'i32.gt_u':0x4b,'i32.le_s':0x4c,'i32.ge_s':0x4e,'i32.ge_u':0x4f,'f32.lt':0x5d,'f32.gt':0x5e,'f32.le':0x5f,'f32.ge':0x60,
 'i32.add':0x6a,'i32.sub':0x6b,'i32.mul':0x6c,'i32.and':0x71,'i32.or':0x72,'i32.shl':0x74,'i32.shr_s':0x75,'i32.shr_u':0x76,'f32.add':0x92,'f32.sub':0x93,'f32.mul':0x94,'f32.min':0x96,'f32.max':0x97}
SIMD = {'v128.load':0,'v128.load8x8_u':2,'v128.load64_splat':10,'v128.store64_lane':91,'i16x8.q15mulr_sat_s':130,'i16x8.shl':139,'i16x8.shr_u':141,'i16x8.sub':145,'i32x4.shr_s':172,'i32x4.dot_i16x8_s':186,'v128.store':11,'i8x16.shuffle':13,'i16x8.splat':16,'i32x4.splat':17,'f32x4.splat':19,'i32x4.extract_lane':27,'f32x4.le':69,'f32x4.ge':70,'v128.and':78,'v128.load64_zero':93,'i8x16.narrow_i16x8_u':102,'i16x8.narrow_i32x4_s':133,
 'i16x8.extend_low_i8x16_u':137,'i16x8.add':142,'i16x8.mul':149,'i32x4.all_true':163,'i32x4.shr_u':173,'i32x4.extmul_low_i16x8_u':190,'f32x4.add':228,'f32x4.mul':230,'i32x4.trunc_sat_f32x4_s':248}
TIPO = {'i32':0x7f,'f32':0x7d,'v128':0x7b}; ALIN = {'v128.load':4,'v128.store':4,'v128.load64_zero':3,'v128.load8x8_u':3,'v128.load64_splat':3,'v128.store64_lane':3,'i32.load':2,'f32.load':2,'i32.store':2}

def u(n):                                       # entero sin signo en LEB128
    r=b''
    while True:
        b=n&127; n>>=7; r+=bytes([b|128 if n else b])
        if not n: return r
def s(n):                                       # con signo
    r=b''
    while True:
        b=n&127; n>>=7
        if n==0 and not b&64 or n==-1 and b&64: return r+bytes([b])
        r+=bytes([b|128])
def vec(x): return u(len(x))+b''.join(x)
def trozo(id,b): return bytes([id])+u(len(b))+b

def ensambla(texto):
    texto=re.sub(r';;.*','',texto); fs=[]
    for c in re.split(r'\(func ',texto)[1:]:
        nom=c.split()[0]; pa=re.findall(r'\(param (\w+) (\w+)\)',c); lo=re.findall(r'\(local (\w+) (\w+)\)',c); re_=re.findall(r'\(result (\w+)\)',c); ix={n:i for i,(n,_) in enumerate(pa+lo)}; cod=b''
        for li in c[c.rindex(re.findall(r'\([^()]*\)',c)[-1])+len(re.findall(r'\([^()]*\)',c)[-1]):].rstrip().rstrip(')').splitlines():
            w=li.split()
            if not w: continue
            o,a=w[0],w[1:]
            if o in('block','loop','if'): cod+=bytes([LLANO[o],0x40])
            elif o in('br','br_if'): cod+=bytes([LLANO[o]])+u(int(a[0]))
            elif o.startswith('local.'): cod+=bytes([LLANO[o]])+u(ix[a[0]])
            elif o=='i32.const': cod+=b'\x41'+s(int(a[0]))
            elif o=='f32.const': cod+=b'\x43'+struct.pack('<f',float(a[0]))
            elif o=='i32.trunc_sat_f32_s': cod+=b'\xfc\x00'
            elif o in LLANO: cod+=bytes([LLANO[o]])+(u(ALIN[o])+u(int(a[0])) if o in ALIN else b'')
            else: cod+=b'\xfd'+u(SIMD[o])+(u(ALIN[o])+u(int(a.pop(0))) if o in ALIN else b'')+bytes(int(x) for x in a)
        fs.append((nom,[TIPO[t] for _,t in pa],[TIPO[t] for t in re_],[TIPO[t] for _,t in lo],cod))
    m=b'\0asm\1\0\0\0'+trozo(1,vec([b'\x60'+vec([bytes([t]) for t in f[1]])+vec([bytes([t]) for t in f[2]]) for f in fs]))
    m+=trozo(2,vec([vec([bytes([x]) for x in b'e'])+vec([bytes([x]) for x in b'm'])+b'\x02\x00'+u(1)]))       # la memoria la pone js/pincel.js
    m+=trozo(3,vec([u(i) for i in range(len(fs))]))+trozo(7,vec([vec([bytes([x]) for x in f[0].encode()])+b'\x00'+u(i) for i,f in enumerate(fs)]))
    return m+trozo(10,vec([(lambda b:u(len(b))+b)(vec([b'\x01'+bytes([t]) for t in f[3]])+f[4]) for f in fs]))

if __name__=='__main__':
    m=ensambla(WAT); p=Path(__file__).resolve().parent.parent/'js'/'pincel.js'; t=p.read_text(encoding='utf8')
    n,k=re.subn(r"var NUCLEO = '[^']*'","var NUCLEO = '"+base64.b64encode(m).decode()+"'",t); assert k==1,'falta NUCLEO en js/pincel.js'
    p.write_text(n,encoding='utf8',newline='\n'); print(len(m),'bytes')
