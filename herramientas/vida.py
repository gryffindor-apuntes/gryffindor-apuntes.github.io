"""Piezas móviles de los dibujos: recorta llamas, alas, humo… de img/dib a img/vivo/<nombre>.webp y escribe js/vida.js.
Uso: python herramientas/vida.py  (los rehace todos en unos segundos). Necesita: pip install numpy opencv-python pillow
Cada pieza: (tipo, polígono en %, opciones). opciones: k=color que se queda, q=1 quita la pieza del dibujo de base, o=(x,y) eje en %, d=duración, a=amplitud, r=retardo, v=(ampl,dur) vaivén de todo."""
import sys,os,json,glob
import numpy as np, cv2
from PIL import Image,ImageDraw
AQUI=os.path.dirname(os.path.abspath(__file__)); P=os.path.dirname(AQUI);
def el(cx,cy,rx,ry=None,n=40): ry=ry or rx; return [(cx+rx*np.cos(t),cy+ry*np.sin(t)) for t in np.linspace(0,2*np.pi,n,endpoint=False)]
def ca(x0,y0,x1,y1): return [(x0,y0),(x1,y0),(x1,y1),(x0,y1)]
F=dict(k='fuego')
V={
'vela':[('llama',[(45,0),(51,8),(55,17),(53,25),(48,29),(44,29),(39,25),(37,18),(40,8)],dict(q=1,o=(46,29),d=1.7)),('res',(46,19,23),dict(d=2.3))],
'mano-gloria':[('llama',[(69,0),(77,3),(76,11),(72,17),(69,21.5),(63,22),(59,17),(60,10),(67,8),(70.5,5)],dict(q=1,o=(66,21.5),d=1.5)),('res',(67,14,15),dict(d=2.1))],
'llama-mano':[('llama',[(75,0),(80,7),(78,15),(79,27),(77,37),(68,47),(60,41),(55,34),(57,24),(62,17),(64,8),(70,3)],dict(q=1,o=(67,46),d=1.4)),('res',(68,28,22),dict(d=1.9))],
'farol':[('llama',[(38,43),(44,53),(43,60),(39,65),(34,61),(33.5,52)],dict(k='fuego',o=(38.5,64),d=1.6)),('res',(39,62,24),dict(d=2.2)),('bate',[(66,44),(65,37),(70,31),(79,29),(84,23),(95,21),(98,28),(91,37),(87,43),(80,45),(73,46)],dict(q=1,o=(80,35),d=.16,a=.72,g=-28,v=(9,6.5)))],
'chimenea':[('llama',[(16,68),(19,53),(25,46),(28,36),(32,32),(34,46),(33,72),(20,76)],dict(F,o=(27,73),d=1.25)),('llama',[(29,72),(30,40),(33,33),(38,44),(44,50),(48,61),(46,73),(36,76)],dict(F,o=(37,73),d=1.6,r=.5)),('res',(32,60,24),dict(d=1.7)),('pavesa',(32,50,14,18),dict(n=4))],
'caldero-fuego':[('llama',[(42,90),(44,81),(52,78),(56,70),(60,69),(62,92)],dict(F,o=(53,90),d=1.2)),('llama',[(58,92),(59,69),(64,77),(71,80),(75,88),(69,92)],dict(F,o=(66,90),d=1.5,r=.4)),('res',(60,84,20),dict(d=1.8)),('humo',[(34,32),(34,20),(42,12),(50,2),(70,0),(93,0),(94,11),(84,19),(74,22),(67,30),(64,34),(46,35)],dict(q=1,pie=(24,31),d=7))],
'caldero-lena':[('llama',[(2,84),(3,58),(10,66),(25,73),(28,60),(33,52),(38,66),(44,78),(42,88),(20,86)],dict(F,o=(28,86),d=1.35)),('llama',[(36,90),(42,74),(50,76),(56,74),(60,90)],dict(F,o=(50,89),d=1.1,r=.3)),('llama',[(54,88),(58,62),(66,52),(71,67),(80,71),(90,57),(94,70),(86,82),(72,87)],dict(F,o=(68,86),d=1.6,r=.6)),('res',(50,82,34),dict(d=1.9)),('pavesa',(50,66,60,20),dict(n=4))],
'varita-caldero':[('llama',[(20,92),(21,74),(28,76),(36,80),(40,74),(47,82),(48,94),(24,92)],dict(F,o=(36,92),d=1.3)),('llama',[(45,94),(50,80),(58,72),(66,70),(72,78),(80,74),(82,90),(66,94)],dict(F,o=(64,92),d=1.55,r=.5)),('res',(52,86,26),dict(d=1.8)),('humo',[(56,38),(59,28),(54,20),(57,9),(75,5),(96,2),(94,13),(82,16),(92,26),(90,38),(82,42),(66,43)],dict(q=1,pie=(29,38),d=6.5)),('estrella',(50.5,28.5,17),dict(d=2.4))],
'h-relatos':[('llama',[(37,86),(42,68),(48,57),(51,46),(53,60),(51,88)],dict(F,o=(47,86),d=1.2)),('llama',[(49,88),(50,56),(53,45),(58,50),(63,66),(66,82),(60,88)],dict(F,o=(57,86),d=1.5,r=.5)),('res',(51,72,17),dict(d=1.8)),('pavesa',(52,52,16,26),dict(n=5))],
'fenix':[('llama',[(42,92),(44,80),(52,71),(64,70),(72,82),(70,94),(56,97)],dict(F,o=(57,95),d=1.5)),('res',(57,83,20),dict(d=2.1)),('pavesa',(56,70,40,30),dict(n=5))],
'bruja-llamas':[('llama',[(0,99),(1,70),(4,48),(12,48),(20,70),(32,66),(43,64),(40,80),(32,99)],dict(k='azul',o=(18,98),d=1.7)),('llama',[(58,99),(64,84),(75,74),(79,60),(77,48),(87,33),(95,42),(90,55),(100,60),(100,82),(98,99)],dict(k='azul',o=(80,98),d=2.1,r=.7))],
'nomadas':[('llama',[(58,90),(60,77),(65,72),(70,77),(72,90)],dict(F,o=(65,89),d=1.3)),('res',(65,81,9),dict(d=1.7)),('res',(43.5,75,5),dict(d=2.4))],
'caldero-lavanda':[('humo',[(36,37),(35,27),(43,20),(41,8),(52,1),(71,0),(70,6),(83,12),(85,21),(80,29),(68,33),(63,38),(45,38)],dict(q=1,pie=(26,34),d=7))],
'caldero-vapor':[('humo',[(10,31),(11,19),(22,15),(22,7),(45,2),(60,0),(72,8),(86,2),(90,12),(82,21),(93,18),(92,30),(72,37),(30,37)],dict(q=1,pie=(22,31),d=6))],
'copa-humo':[('humo',[(12,37),(13,25),(25,16),(38,17),(41,8),(58,1),(86,0),(87,11),(68,19),(62,29),(54,38)],dict(q=1,pie=(25,34),d=6))],
'dragon':[('humo',[(0,51),(0,28),(4,13),(13,2),(28,0),(43,0),(41,13),(31,20),(24,28),(15,39),(12.5,46),(6,52)],dict(q=1,pie=(36,50),d=6.5))],
'tetera-tortuga':[('humo',[(79,33),(75,24),(61,14),(59,3),(80,0),(99,11),(101,21),(89,24),(88,33)],dict(q=1,pie=(24,33),d=6))],
'boggart':[('parpadea',ca(50.5,38,65,46),dict(d=6))],
'sendero':[('parpadea',ca(25,40,31,45.5),dict(d=5.5)),('parpadea',ca(42,54,48,59),dict(d=7,r=1.4)),('parpadea',ca(58,57.5,64,62),dict(d=6.2,r=3)),('parpadea',ca(88,45.5,94,50.5),dict(d=8,r=2.2)),('res',(68.5,36,15),dict(d=2.6))],
'casa-colonial':[('res',(48,49,7),dict(d=3.1)),('res',(33,76,6.5),dict(d=2.6,r=.8)),('res',(62.5,76,6.5),dict(d=3.4,r=.4)),('res',(82.5,72.5,6),dict(d=2.9,r=1.2)),('res',(45.5,71,6),dict(d=2.2,r=.3))],
'regadera':[('cae',[(-1,99),(-1,78),(3,58),(12,50),(23,42),(34,50),(34,61),(26,74),(18,84),(12,96)],dict(q=1,d=1.5,a=(-9,24)))],
'vaso-gota':[('gotea',ca(42,-1,55,16),dict(q=1,d=2.6,a=34,r=.55)),('onda',(48,38,15,4),dict(d=2.6,r=.55))],
'embudo-frasco':[('gotea',ca(44.5,56,55.5,66.5),dict(q=1,d=2.4,a=25,r=.5)),('onda',(50,91,14,3.2),dict(d=2.4,r=.5,c='#7fa52a'))],
'filtro':[('gotea',ca(45,66,55,76),dict(q=1,d=2.8,a=8,r=.6)),('onda',(50,81.5,14,2.6),dict(d=2.8,r=.6))],
'reaccion':[('burbujas',(38,76,22,34),dict(n=7,d=2.8))],
'tarro':[('burbujas',(28,84,34,34),dict(n=5,d=3.6))],
'ic-matraz':[('burbujas',(41,76,18,20),dict(n=4,d=2.8))],
'diablillo-azul':[('ala',[(41,30),(34,20),(29,9),(33,4),(42,11),(49,22),(51,27),(46,27)],dict(q=1,o=(47,31),d=.10,a=5)),('ala',[(40,44),(33,43.5),(22,38),(12,28),(7,16),(8,9),(20,11),(32,21),(40,32),(43,40)],dict(q=1,o=(42,43),d=.12,a=6)),('ala',[(39,45),(30,41),(18,39.5),(8,46),(9,53),(22,53),(33,51),(39.5,47)],dict(q=1,o=(41,45.5),d=.11,a=-6)),('todo',None,dict(v=(2.2,2.6)))],
'enjambre':[('revolotea',[(7,10),(20,8),(27,6),(35,20),(31,31),(20,36),(8,37),(8,26)],dict(q=1,d=1.5)),('revolotea',[(37,13),(36,3),(47,-1),(52,1),(63,5),(65,15),(55,17),(55,27),(43,27),(39,20)],dict(q=1,d=1.2,r=.4)),('revolotea',[(67,31),(71,21),(68,11),(80,3),(95,2),(97,22),(88,33),(72,35)],dict(q=1,d=1.7,r=.2)),('revolotea',[(1,46),(2,34),(16,32),(25,44),(20,51),(17,61),(5,67),(3,55)],dict(q=1,d=1.3,r=.7,a=.6)),('revolotea',[(101,33),(99,51),(93,63),(80,65),(78,55),(75,50),(80,42),(88,31)],dict(q=1,d=1.6,r=.9,a=.6)),('revolotea',[(3,72),(15,67),(23,74),(22,82),(19,90),(10,99),(6,90),(3,82)],dict(q=1,d=1.4,r=.1,a=.6)),('revolotea',[(98,71),(99,82),(92,86),(92,97),(80,98),(80,86),(76,80),(80,72),(90,66)],dict(q=1,d=1.8,r=.6,a=.6))],
'jaula-abierta':[('revolotea',[(32,33),(33,17),(46,12),(50,20),(63,18),(63,26),(58,33),(57,40),(46,50),(40,48),(38,41),(33,39)],dict(q=1,d=1.5,a=2.2)),('revolotea',[(60,16),(61,7),(74,2),(82,-1),(101,1),(101,9),(97,20),(99,33),(90,33),(76,39),(69,35),(61,24)],dict(q=1,d=1.9,r=.5,a=2.6))],
'hada':[('ala',[(57,30),(44,28.5),(26,22),(10,14),(2,6),(2,-1),(20,0),(30,-1),(45,2),(56,13),(55,21)],dict(q=1,o=(58,29),d=.42,a=3.5)),('ala',[(57,31.5),(44,30.5),(28,31),(14,42),(7,56),(20,54),(36,45),(50,36.5)],dict(q=1,o=(58,31.5),d=.42,a=-3.5)),('todo',None,dict(v=(2.4,3.4)))],
'snitch':[('ala',[(41.5,76),(41,60),(36,41),(20,27),(5,-1),(-1,5),(1,40),(9,72),(22,91),(36,94),(42,86)],dict(q=1,o=(44,78),d=.075,a=7)),('ala',[(58.5,76),(59,60),(64,41),(80,27),(95,-1),(101,5),(99,40),(91,72),(78,91),(64,94),(58,86)],dict(q=1,o=(56,78),d=.075,a=-7)),('todo',None,dict(v=(3.5,2.2)))],
'carta-aviso':[('ala',[(41,33),(30,13),(18,-1),(2,6),(1,30),(10,46),(22,57),(37,51),(41,41)],dict(q=1,o=(42,39),d=.62,a=3.2)),('ala',[(68,37),(80,21),(98,3),(101,14),(93,37),(82,53),(73,57),(70.5,49)],dict(q=1,o=(69,42),d=.62,a=-3.2)),('todo',None,dict(v=(1.8,1.24)))],
'mocos-murcielago':[('bate',[(33,2),(45,-1),(60,8),(72,2),(88,2),(85,12),(73,20),(62,28),(56,18),(48,14),(41,10)],dict(q=1,o=(63,14),d=.17,a=.6,v=(5,4.2))),('bate',[(-1,20),(10,17),(20,24),(33,21),(33,27),(26,39),(18,39),(9,32),(3,26)],dict(q=1,o=(22,29),d=.15,a=.62,v=(6,3.6))),('bate',[(61,26),(72,24),(80,32),(92,26),(101,36),(99,41),(88,37),(78,44),(70,39)],dict(q=1,o=(79,35),d=.18,a=.6,v=(5,5))),('bate',[(43,32),(42,42),(37,51),(20,56),(17,51),(28,44),(33,37)],dict(q=1,o=(32,47),d=.14,a=.62,v=(7,3.9))),('bate',[(41,39),(50,36),(58,41),(61,47),(65,48),(63,54),(53,55),(50,47)],dict(q=1,o=(55,48),d=.16,a=.62,v=(7,4.6)))],
'fantasma':[('todo',None,dict(v=(3.4,6),t='espectro'))],
'dementor':[('todo',None,dict(v=(3,7),t='flota'))],
'libro-vuela':[('flota',[(2,53),(7,20),(20,11),(50,15),(80,11),(91,18),(97,50),(70,50.5),(50,55),(30,50.5)],dict(q=1,d=5,a=3.4))],
'pluma-vuela':[('todo',None,dict(v=(2.6,5.2),t='flota'))],
'arresto':[('flota',[(24,20),(54,2),(70,15),(70,23),(36,38),(25,33)],dict(q=1,d=6,a=4)),('flota',[(63,42),(82,37),(86,50),(85,59),(72,61),(63,53)],dict(q=1,d=5,a=8,r=1.5))],
'jarron-flota':[('flota',[(1,23),(6,2),(20,-1),(41,7),(46,22),(32,30),(26,33),(24,43),(18,47),(7,43),(7,30)],dict(q=1,d=5.4,a=4)),('flota',[(59,29),(63,6),(72,3),(87,15),(91,20),(89,36),(78,36),(66,32)],dict(q=1,d=4.6,a=6,r=1.2)),('flota',el(89,47,9.2,9.6),dict(q=1,d=3.8,a=11,r=2))],
'magia-ninos':[('flota',[(54,30),(59,3),(72,-1),(89,3),(95,20),(95,28),(93,53),(85,55),(81,73),(66,76),(62,53),(55,49)],dict(q=1,d=5,a=3.4)),('flota',[(41,40),(50,32),(52,44),(47,55),(42,51)],dict(q=1,d=3.6,a=9,r=1))],
'esfera-dorada':[('gira',el(53,30,20.5,19.8),dict(d=16)),('res',(53,30,25),dict(d=2.6))],
'collar-maldito':[('late',ca(8,22,92,86),dict(k='verde',o=(50,60),d=3.2,a=.9))],
'varita-elige':[('res',(78.5,9,17),dict(d=2.4)),('estrella',(78.5,9,26),dict(d=3.2))],
'tienda-varitas':[('res',(39,56,13),dict(d=2.3))],
'varita-dos-nucleos':[('late',[(29,46),(50,48),(72,46),(72,66),(29,66)],dict(k='rojo',o=(52,56),d=1.5)),('late',[(29,46),(50,48),(72,46),(72,66),(29,66)],dict(k='azul',o=(52,56),d=1.5,r=.75)),('res',(52,57,14),dict(d=1.3))],
'sastre':[('res',(41.5,62,11),dict(d=2)),('estrella',(41.5,62,19),dict(d=2.6))],
'nuttley':[('res',(88,21,13),dict(d=2.4)),('estrella',(88.5,20.5,16),dict(d=3))],
'coliseo':[('flota',[(45.5,15),(50,10),(52.5,13),(51.5,18),(47,22),(45.5,20)],dict(q=1,d=4.6,a=12)),('flota',[(53,7),(55,3),(62,1),(63.5,4),(62.5,9),(55,12)],dict(q=1,d=5.4,a=10,r=1.6)),('flota',ca(73.5,6.5,76.5,11.5),dict(q=1,d=3.8,a=26,r=.7)),('res',(87.5,33,9),dict(d=3.4))],
'reparacion-grupo':[('flota',[(35.5,11),(38,8.5),(41,10),(41,15),(37,17),(35.5,15)],dict(q=1,d=4.4,a=13)),('flota',[(45,9),(47,6.5),(52,6.5),(52.5,11),(48,13),(45,12)],dict(q=1,d=5.2,a=13,r=1.4)),('res',(49,37,11),dict(d=2.2)),('res',(33,34,6),dict(d=1.9,r=.6)),('res',(64,34,6),dict(d=2.5,r=1.1))],
'pocionista':[('flota',[(13,19),(15,8),(20,-1),(30,2),(30,14),(27,29),(21,31),(14,25)],dict(q=1,d=4.4,a=6)),('flota',ca(47,12,52,19),dict(q=1,d=3.6,a=22,r=.9)),('flota',ca(26,36,30.5,44),dict(q=1,d=4,a=16,r=1.8)),('res',(56.5,26.5,8),dict(d=2)),('estrella',(56.5,26.5,13),dict(d=2.7))],
'mente-emociones':[('late',[(0,8),(31,8),(31,30),(24,48),(0,50)],dict(k='oro',o=(20,30),d=3.4,a=.8)),('rayo',ca(81,28,96,58),dict(k='oro',o=(88,42),d=2.8))],
'oculus':[('flota',[(21.5,29),(25,26),(27,28),(27,36),(24,39),(21.5,35)],dict(q=1,d=3.6,a=12)),('flota',[(30,24),(35,21),(42.5,22),(41,29),(31,38),(30,34)],dict(q=1,d=4.6,a=10,r=.8)),('flota',[(44,22),(49,10),(53,11),(53,15),(47,25),(44,25)],dict(q=1,d=5.2,a=9,r=2)),('flota',[(35,43),(41,36),(44,38),(43.5,43),(36,48)],dict(q=1,d=4,a=12,r=1.4))],
'silla-cenizas':[('res',(50,24,6),dict(d=3)),('estrella',(49.5,23.5,9),dict(d=3.6))],
'cinta-medir':[('flota',[(37,22),(40,12),(50,9),(62,14),(74,9),(80,11),(80,18),(72,24),(58,24),(50,20),(48,22),(56,27),(55,32),(44,30),(38,27)],dict(q=1,d=5,a=9)),('flota',[(28,92),(30,84),(38,80),(50,82),(60,79),(65,78),(66,82),(62,88),(48,89),(38,88),(33,92),(35,97),(34,101),(29,98)],dict(q=1,d=5.8,a=10,r=1.7))],
'varita-ajena':[('flota',[(38,36),(40,29),(95,4),(99,6),(96,10),(50,38),(42,40)],dict(q=1,d=1.9,a=4)),('estrella',(97,6.5,11),dict(d=1.5))],
'lumos':[('res',(38,35,30),dict(d=2.8)),('estrella',(38,35.5,24),dict(d=3.4))],
'arqueologa':[('res',(86,61,11),dict(d=2.4))],
'taller-varitas':[('res',(26,14,13),dict(d=2.5))],
'galaxia':[('todo',None,dict(v=(0,260),t='gira'))],
'desarme':[('late',ca(41,18,72,58),dict(k='rojo',o=(42,42),d=1.6,a=1))],
'varita-chispa':[('res',(80,18,20),dict(d=2.2)),('estrella',(80,18,34),dict(d=3.2))],
'solem':[('res',(76.5,21,24),dict(d=2.6)),('estrella',(76.5,21,40),dict(d=3.6))],
'varita-fina':[('estrella',(92,7.5,20),dict(d=2.6)),('res',(92,7.5,11),dict(d=2.1))],
'varita-luz':[('res',(82,17,17),dict(d=2.4)),('estrella',(82,17,30),dict(d=3.1))],
'pilar-varita':[('res',(69,24,19),dict(d=2.5)),('estrella',(69,24,32),dict(d=3.4))],
'varitas-cruzadas':[('res',(50,38,15),dict(d=2)),('estrella',(50,38,24),dict(d=2.7))],
'chispas':[('late',[(46,0),(72,0),(68,14),(58,32),(48,26)],dict(k='rojo',o=(53,36),d=1.5)),('late',[(54,36),(58,18),(74,6),(94,4),(90,18),(70,24)],dict(k='oro',o=(53,36),d=1.9,r=.4)),('late',[(56,35),(70,22),(98,12),(100,34),(80,32)],dict(k='verde',o=(53,36),d=1.7,r=.9)),('late',[(58,34),(76,30),(100,36),(96,54),(68,44)],dict(k='azul',o=(53,36),d=2.1,r=.2)),('estrella',(53,36,14),dict(d=1.8))],
'verdimillius':[('late',ca(20,0,100,92),dict(k='verde',o=(54,45),d=2.2,a=.8)),('res',(54,45,9),dict(d=1.6))]+[('estrella',e,dict(d=2+i*.37,r=i*.5)) for i,e in enumerate([(70.5,12,11),(88.5,21,15),(86,49,14),(50,24,8),(41,27,9)])],
'rayo-maldicion':[('rayo',ca(48,0,100,64),dict(k='verde',o=(60,34),d=1.7))],
'escudo-magico':[('late',ca(48,0,100,100),dict(k='azul',o=(78,40),d=2.6,a=.8)),('estrella',(78.5,39,20),dict(d=2.4)),('res',(78.5,39,11),dict(d=1.8))],
'flipendo':[('late',[(26,30),(40,4),(60,-1),(76,4),(74,24),(70,30),(76,44),(70,56),(56,60),(40,76),(28,60)],dict(k='azul',o=(56,48),d=1.8,a=1,e=1.05)),('estrella',(70,45,22),dict(d=1.8))],
'brazo-magia':[('res',(20,62,9),dict(d=2.4)),('estrella',(93,28,9),dict(d=2.2))],
'mandragora':[('mece',[(-1,-1),(101,-1),(101,66),(72,66),(30,66),(-1,66)],dict(q=1,o=(50,70),d=.9,a=1.1))],
'raiz-mandragora':[('todo',None,dict(v=(1.3,1.1),t='mece'))],
'tentacula':[('mece',[(7,20),(20,19),(33,27),(30,-1),(60,-1),(86,7),(83,25),(72,31),(98,33),(98,53),(86,53),(76,57),(70,65),(40,65),(34,51),(20,51),(7,44)],dict(q=1,o=(50,74),d=4.4,a=1.8))],
'carnivora':[('mece',[(3,30),(24,28),(26,8),(50,3),(76,10),(98,14),(98,34),(84,44),(76,48),(66,62),(40,62),(22,54),(22,42),(14,46),(4,46)],dict(q=1,o=(52,72),d=3.6,a=1.5))],
'sauce':[('todo',None,dict(v=(1.1,5),t='cimbrea'))],
'kneazle':[('mece',[(60,40),(60,13),(72,6),(101,8),(101,40),(95,62),(84,78),(86,90),(79,97),(71,96),(75,84),(72,68),(83,52),(86,34),(74,38)],dict(q=1,o=(74,94),d=2.8,a=2.6))],
'sol-ema':[('gira',('anillo',51,50,23.6),dict(q=1,d=120,o=(51,50)))],
'sol-peq':[('gira',('anillo',50,47,20.8),dict(q=1,d=110,o=(50,47)))],
'cometa':[('late',ca(8,0,100,90),dict(k='azul',o=(14,86),d=2.8,a=.8)),('res',(14,85,14),dict(d=2))],
'ic-voz':[('late',ca(42,26,100,56),dict(k='oro',o=(42,51),d=2.4,a=1))],
'mansour':[('estrella',(87.5,11,24),dict(d=3))],
'brote':[('estrella',(60,10.5,17),dict(d=2.8))],
'mapa-rastro':[('res',(56,47,14),dict(d=2.6)),('onda',(56,47,25,23),dict(d=3.2,c='#e2a01f')),('onda',(56,47,25,23),dict(d=3.2,r=1.6,c='#e2a01f'))],
'arbol-varitas':[('res',(48.5,11,13),dict(d=3.4)),('estrella',(48.5,11,20),dict(d=3.8)),('estrella',(18,35,12),dict(d=3.1,r=1.3))],
'i-planetario':[('res',(47.5,22,14),dict(d=2.6))],
'h-amuleto':[('res',(50.5,59,17),dict(d=2.8))],
'busto-aura':[('estrella',e,dict(d=2.7+i*.37%2,r=i*.7)) for i,e in enumerate([(53,6,10),(4.5,49,10),(95,46.5,10)])],
'osa-mayor':[('estrella',e,dict(d=2.7+i*.37%2,r=i*.7)) for i,e in enumerate([(69,17,17),(10.5,40,9),(24.5,35.5,10),(38,42.5,9),(54,52,10),(83,48.5,10),(57,66.5,10),(78.5,66.5,9)])],
'leo':[('estrella',e,dict(d=2.7+i*.37%2,r=i*.7)) for i,e in enumerate([(67,39.5,16),(42,22,10),(50,43.5,8),(35,41.5,9),(24,51,9),(21.5,64,8),(62,25,7)])],
'telescopio':[('estrella',e,dict(d=2.7+i*.37%2,r=i*.7)) for i,e in enumerate([(67,15,17),(51,21,6)])],
'libro-estrella':[('estrella',e,dict(d=2.7+i*.37%2,r=i*.7)) for i,e in enumerate([(31.5,30,24),(58,34,6),(69,18,5),(73,28,5)])],
'planetas':[('estrella',e,dict(d=2.7+i*.37%2,r=i*.7)) for i,e in enumerate([(49.5,46.5,15),(25,26,10),(70,13,9),(76,27,9),(16,68,9),(81,65,9)])],
'reloj-arena':[('arena',(49.4,50,2.2,21),{})],'reloj-libros':[('arena',(51.6,49,1.6,22),{})],
}
FUERA='fases fases-num filtro estatuto h-escritos gran-bano glicinia hortensias jarra lechuza marea ruinas tabla-cuchillo tarro trapo tierra-pala trasplante reaccion sol-peq bowtruckle-mano nomadas nox registro-criaturas regadera hombre-lobo mapa-rastro castillo-risco gilgamesh luna-nubes bruja-llamas estados chispas enjambre osa-mayor leo libro-estrella planetas verdimillius sendero'.split()
def clave(a,k):
    rgb=a[...,:3].astype(np.float32); hsv=cv2.cvtColor(rgb,cv2.COLOR_RGB2HSV); h,s,v=hsv[...,0],hsv[...,1],hsv[...,2]; so=lambda x,a,b:np.clip((x-a)/(b-a),0,1); ban=lambda a,b,m=10:so(h,a-m,a)*(1-so(h,b,b+m))
    if k=='fuego': return ban(24,62)*so(s,.35,.6)*so(v,.62,.86)
    if k=='oro': return ban(32,60)*so(s,.25,.45)*so(v,.55,.75)
    if k=='azul': return ban(192,250)*so(s,.10,.28)*so(v,.42,.6)
    if k=='verde': return ban(66,165)*so(s,.25,.45)*so(v,.25,.45)
    if k=='rojo': return np.maximum(so(h,335,348),1-so(h,14,24))*so(s,.35,.55)*so(v,.5,.7)
def trabaja(n):
    im=Image.open(f'{P}/img/dib/{n}.webp').convert('RGBA'); a=np.asarray(im).astype(np.float32)/255; H,W=a.shape[:2]; base=a.copy(); piezas=[]; datos=[]; quita=False
    def masc(pol,pie=None):
        m=Image.new('L',(W*2,H*2),0)
        if pol[0]=='anillo':
            yy,xx=np.mgrid[0:H,0:W]; return np.clip(np.hypot((xx-pol[1]/100*W),(yy-pol[2]/100*H))-pol[3]/100*W,0,1)
        ImageDraw.Draw(m).polygon([(x/100*W*2,y/100*H*2) for x,y in pol],fill=255); r=np.asarray(m.resize((W,H),Image.BOX)).astype(np.float32)/255; return r
    for t,pol,o in V.get(n,[]):
        o=dict(o); d=o.get('d',2); r=o.get('r',0)
        if t in('res','estrella','onda','pavesa','burbujas','arena'): datos.append([t,[round(v,1) for v in pol],{k:v for k,v in o.items() if k in('d','r','n','c')}]); continue
        if t=='todo': datos.append(['todo',o.get('t','flota'),o['v'][0],o['v'][1]]); quita=quita or o.get('t')!='x'; continue
        m=masc(pol); p=a.copy()
        if o.get('k'): p[...,3]*=m*clave(a,o['k'])
        elif t=='parpadea':                              # el mismo trozo sin ojos
            z=(m>.5); L=a[...,:3].max(2); sat=a[...,:3].max(2)-a[...,:3].min(2); fon=np.median(L[z]); ojo=(z&(L>fon+.10)).astype(np.uint8); ojo=cv2.dilate(ojo,np.ones((5,5),np.uint8)); q=cv2.inpaint((a[...,:3]*255).astype(np.uint8),ojo*255,4,cv2.INPAINT_TELEA); p[...,:3]=q/255.; p[...,3]=a[...,3]*cv2.GaussianBlur(cv2.dilate(ojo,np.ones((3,3),np.uint8)).astype(np.float32),(0,0),1.2)
        else:
            if o.get('pie'):                             # el pie del humo se queda en el dibujo y se funde con el que sube
                yy=np.mgrid[0:H,0:W][0]/H*100; m=m*np.clip((o['pie'][1]-yy)/(o['pie'][1]-o['pie'][0]),0,1)
            p[...,3]*=m
        if o.get('q'):
            quita=True
            if o.get('pie'): base[...,3]*=1-m
            else: base[...,3]*=1-cv2.erode(m,np.ones((3,3),np.uint8))
        ys,xs=np.where(p[...,3]>.02)
        if not len(xs): print('VACIA',n,t); continue
        x0,x1,y0,y1=max(0,xs.min()-1),min(W,xs.max()+2),max(0,ys.min()-1),min(H,ys.max()+2); piezas.append(p[y0:y1,x0:x1]); ox,oy=o.get('o',((x0+x1)/2/W*100,(y0+y1)/2/H*100))
        q=dict(d=d); 
        for k in('r','a','g','v','e'):
            if k in o: q[k]=o[k]
        datos.append([t,len(piezas)-1,[x0/W*100,y0/H*100,(x1-x0)/W*100,(y1-y0)/H*100],[(ox/100*W-x0)/(x1-x0)*100,(oy/100*H-y0)/(y1-y0)*100],q])
    if not piezas: return n,datos,('todo',0) if quita else None
    trozos=([base] if quita else [])+piezas; orden=sorted(range(len(trozos)),key=lambda i:-trozos[i].shape[0]); ancho=max(max(t.shape[1] for t in trozos),int(np.sqrt(sum((t.shape[0]+2)*(t.shape[1]+2) for t in trozos))*1.08)); x=y=al=0; pos={}
    for i in orden:
        h,w=trozos[i].shape[:2]
        if x+w>ancho: x=0; y+=al+2; al=0
        pos[i]=(x,y); x+=w+2; al=max(al,h)
    AW=max(pos[i][0]+trozos[i].shape[1] for i in pos); AH=y+al; at=np.zeros((AH,AW,4),np.float32)
    for i,(x,y) in pos.items(): h,w=trozos[i].shape[:2]; at[y:y+h,x:x+w]=trozos[i]
    os.makedirs(P+'/img/vivo',exist_ok=True); f=f'{P}/img/vivo/{n}.webp'; Image.fromarray((np.clip(at,0,1)*255+.5).astype(np.uint8),'RGBA').save(f,quality=84,alpha_quality=80,method=6)
    def celda(i): h,w=trozos[i].shape[:2]; x,y=pos[i]; return [round(AW/w*100,2),round(AH/h*100,2),round(x/(AW-w)*100,3) if AW>w else 0,round(y/(AH-h)*100,3) if AH>h else 0]
    for d in datos:
        if len(d)==5: d[1]=celda(d[1]+(1 if quita else 0)); d[2]=[round(v,2) for v in d[2]]; d[3]=[round(v,1) for v in d[3]]
    return n,datos,(celda(0) if quita else 0,os.path.getsize(f))
if __name__=='__main__':
    from concurrent.futures import ProcessPoolExecutor
    E=json.load(open(AQUI+'/estrellas.json'))      # estrellitas que centellean en cada dibujo: [x, y, tamaño] en %
    ns=[n for n in V if os.path.exists(f'{P}/img/dib/{n}.webp') and V[n]]; print('sin dibujo:',[n for n in V if not os.path.exists(f'{P}/img/dib/{n}.webp')])
    with ProcessPoolExecutor(8) as ex: R=list(ex.map(trabaja,ns))
    D={}; peso=0
    for n,d,z in R:
        x={'p':d}
        if z and z[0]=='todo': x['b']=1
        elif z: x['s']=1; peso+=z[1]; x.update({'b':z[0]} if z[0] else {})
        D[n]=x
    for n,e in E.items():
        if n in FUERA: continue
        q=[s for s in e if not any(p[0]=='estrella' and np.hypot(s[0]-p[1][0],s[1]-p[1][1])<6 for p in D.get(n,{}).get('p',[]))]
        if q: D.setdefault(n,{})['e']=q
    for f in glob.glob(P+'/img/vivo/*.webp'):
        if not D.get(os.path.basename(f)[:-5],{}).get('s'): os.remove(f)
    open(P+'/js/vida.js','w',encoding='utf8',newline='\n').write('/* Generado con herramientas/vida.py: qué se mueve en cada dibujo y dónde. Lo lee js/vivo.js. */\nvar VIDA = '+json.dumps(D,separators=(',',':'),ensure_ascii=False)+';\n')
    print(len(D),'dibujos con vida;',sum(1 for x in D.values() if x.get('s')),'con piezas,',peso//1024,'KB; datos',os.path.getsize(P+'/js/vida.js')//1024,'KB')
