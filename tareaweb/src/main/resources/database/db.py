from sqlalchemy import create_engine, Column, Integer, BigInteger, String, ForeignKey,INT,VARCHAR,DATETIME,Enum,TEXT,func
from sqlalchemy.orm import sessionmaker, declarative_base, relationship
import json
from datetime import datetime
import time

DB_NAME = "tarea2"
DB_USERNAME = "cc5002"
DB_PASSWORD = "programacionweb"
DB_HOST = "localhost"
DB_PORT = 3306


DATABASE_URL = f"mysql+pymysql://{DB_USERNAME}:{DB_PASSWORD}@{DB_HOST}:{DB_PORT}/{DB_NAME}"

engine = create_engine(DATABASE_URL, echo=False, future=True)
SessionLocal = sessionmaker(bind=engine)

Base = declarative_base()

class region(Base):
    __tablename__ = "region"
    id = Column(INT, primary_key=True)
    nombre = Column(VARCHAR(200),nullable=False)

class comuna(Base):
    __tablename__ = "comuna"
    id = Column(INT, primary_key=True)
    nombre = Column(VARCHAR(200),nullable=False)
    region_id = Column(INT,ForeignKey("region.id"),nullable=False)


class aviso_adopcion(Base):
    __tablename__ = "aviso_adopcion"
    id = Column(INT, primary_key=True,autoincrement=True)
    fecha_ingreso = Column(DATETIME,nullable=False)
    comuna_id = Column(INT,ForeignKey("comuna.id"),nullable=False)
    sector = Column(VARCHAR(100))
    nombre = Column(VARCHAR(200),nullable=False)
    email = Column(VARCHAR(100), nullable=False)
    celular = Column(VARCHAR(15))
    tipo = Column(Enum("gato","perro"),nullable=False)
    cantidad = Column(INT, nullable=False)
    edad = Column(INT,nullable=False)
    unidad_medida = Column(Enum("a","m"),nullable=False)
    fecha_entrega = Column(DATETIME,nullable=False)
    descripcion = Column(TEXT(500))
    comuna = relationship("comuna")

class foto(Base):
    __tablename__ = "foto"
    id = Column(INT, primary_key=True,autoincrement=True)
    ruta_archivo = Column(VARCHAR(300),nullable=False)
    nombre_archivo = Column(VARCHAR(300),nullable=False)
    actividad_id = Column(INT,ForeignKey("aviso_adopcion.id"),nullable=False) 


class contactar_por(Base):
    __tablename__ = "contactar_por"
    id = Column(INT, primary_key=True,autoincrement=True)
    nombre = Column(Enum("whatsapp","telegram","X","instagram","tikTok","otra"),nullable=False)
    identificador = Column(VARCHAR(150),nullable=False)
    actividad_id = Column(INT,ForeignKey("aviso_adopcion.id"),nullable=False) 

class comentario(Base):
    __tablename__ = "comentario"
    id = Column(INT, primary_key=True, autoincrement=True)
    nombre = Column(VARCHAR(80), nullable=False)
    texto = Column(VARCHAR(300), nullable=False)
    fecha = Column(DATETIME, nullable=False, default=datetime.now)
    aviso_id = Column(INT, ForeignKey("aviso_adopcion.id"), nullable=False)



def crear_aviso(p_comuna,nombre,email,tipo,cantidad,edad,unidad,fecha_entrega,lista_ruta_archivo,lista_nombre_archivo,sector,cel,contacto,identificar,descripcion):

    if not sector:
        sector = None
    if not cel:
        cel = None
    if not contacto:
        contacto = None
    if not descripcion:
        descripcion = None
    if not identificar:
        identificar = None
        
    session = SessionLocal()

    comuna_obj = session.query(comuna).filter(comuna.nombre == p_comuna).first()  

    nuevo_aviso = aviso_adopcion(fecha_ingreso= datetime.now(),
                        comuna_id=comuna_obj.id,
                        sector=sector,
                        nombre=nombre,
                        email=email,
                        celular=cel,
                        tipo=tipo,
                        cantidad=cantidad,
                        edad=edad,
                        unidad_medida=unidad,
                        fecha_entrega=fecha_entrega,
                        descripcion=descripcion
                        )
    
    numero_archivos = len(lista_ruta_archivo)
    session.add(nuevo_aviso)
    session.flush()

    for i in range(numero_archivos):
        nuevo_foto = foto(ruta_archivo=lista_ruta_archivo[i],
                      nombre_archivo=lista_nombre_archivo[i],
                      actividad_id=nuevo_aviso.id
                      )    
        session.add(nuevo_foto)

    if contacto != None:
        nuevo_contacto = contactar_por(nombre = contacto,
                                       identificador = identificar,
                                       actividad_id = nuevo_aviso.id
                     )   
        session.add(nuevo_contacto)

    
    
    session.commit()
    session.close()
def crear_comentario(aviso_id, nombre, texto):

    session = SessionLocal()

    nuevo_comentario = comentario(
        nombre=nombre,
        texto=texto,
        fecha=datetime.now(),
        aviso_id=aviso_id
    )

    session.add(nuevo_comentario)
    session.commit()
    session.close()
def get_5_avisos():
    session = SessionLocal()

    avisos_db = session.query(aviso_adopcion.id,aviso_adopcion.comuna_id,aviso_adopcion.fecha_ingreso,aviso_adopcion.sector,aviso_adopcion.cantidad,aviso_adopcion.tipo,aviso_adopcion.edad,aviso_adopcion.unidad_medida).order_by(aviso_adopcion.fecha_ingreso.desc()).limit(5).all()
    return_avisos = []
    if avisos_db:
        for avi in avisos_db:
            temp_aviso = {
                "id":avi[0],
                "fecha_ingreso":avi[2],
                "sector": avi[3],
                "cantidad": avi[4],
                "tipo[gato or perro]":avi[5],
                "edad": avi[6],
                "unidad[a or m]": avi[7],
                "comuna": session.query(comuna.nombre).filter(comuna.id == avi[1]).first()[0],
                "foto[nombre,ruta]": session.query(foto.nombre_archivo,foto.ruta_archivo).filter(foto.actividad_id == avi[0]).first()
            }

            return_avisos.append(temp_aviso)

    session.close()

    return return_avisos






def get_comunas(region_nombre):
    session = SessionLocal()

    comunas_query = session.query(comuna.nombre).join(
        region, comuna.region_id == region.id
    ).filter(region.nombre == region_nombre).order_by(comuna.nombre).all()
    
    lista_comunas = [c[0] for c in comunas_query]
    session.close()

    return lista_comunas

def get_regiones():
    session = SessionLocal()
    regiones_query = session.query(region.nombre).order_by(region.nombre).all()
    
    lista_regiones = [r[0] for r in regiones_query]
    
    session.close()

    return lista_regiones


def get_aviso_count():
    session = SessionLocal()
    count = session.query(aviso_adopcion.id).count()
    session.close()
    return count




def get_paginated_avisos(page=1):
    session = SessionLocal()
    per_page=5

    offset = (page - 1) * per_page
    

    avisos = session.query(aviso_adopcion.id,
                           aviso_adopcion.comuna_id,
                           aviso_adopcion.fecha_ingreso,
                           aviso_adopcion.fecha_entrega,
                           aviso_adopcion.sector,
                           aviso_adopcion.cantidad,
                           aviso_adopcion.tipo,
                           aviso_adopcion.edad,
                           aviso_adopcion.unidad_medida,
                           aviso_adopcion.nombre) \
                           .order_by(aviso_adopcion.fecha_ingreso.desc()) \
                           .offset(offset) \
                           .limit(per_page) \
                           .all()
    
    return_avisos = []
    if avisos:
        for avi in avisos:
            temp_aviso = {
                "nombre":avi[9],
                "id":avi[0],
                "fecha_ingreso":avi[2],
                "fecha_entrega":avi[3],
                "sector": avi[4],
                "cantidad": avi[5],
                "tipo[gato or perro]":avi[6],
                "edad":avi[7],
                "unidad[a or m]":avi[8],
                "comuna": session.query(comuna.nombre).filter(comuna.id == avi[1]).first()[0],
                "foto[nombre,ruta]": session.query(foto.nombre_archivo,foto.ruta_archivo).filter(foto.actividad_id == avi[0]).first(),
                "contacto[nombre,id]": session.query(contactar_por.nombre,contactar_por.identificador).filter(contactar_por.actividad_id == avi[0]).first()
            }
            return_avisos.append(temp_aviso)


    session.close()
    return return_avisos


# En db.py, reemplaza la función get_aviso_by_id() existente

def get_aviso_by_id(aviso_id):
    session = SessionLocal()

    aviso = session.query(aviso_adopcion).filter(aviso_adopcion.id == aviso_id).first()


    if not aviso:
        session.close()
        return None

    comuna_nombre = session.query(comuna.nombre).filter(comuna.id == aviso.comuna_id).first()[0]

    fotos = session.query(foto.nombre_archivo, foto.ruta_archivo).filter(foto.actividad_id == aviso.id).all()

    contacto = session.query(contactar_por.nombre, contactar_por.identificador).filter(contactar_por.actividad_id == aviso.id).first()

    comentarios_db = session.query(comentario).filter(
        comentario.aviso_id == aviso_id
    ).order_by(comentario.fecha.desc()).all()

    aviso_data = {
        "id": aviso.id,
        "nombre": aviso.nombre,
        "fecha_ingreso": aviso.fecha_ingreso,
        "fecha_entrega": aviso.fecha_entrega,
        "sector": aviso.sector,
        "cantidad": aviso.cantidad,
        "tipo": aviso.tipo,
        "edad": aviso.edad,
        "unidad": "años" if aviso.unidad_medida == "a" else "meses",
        "comuna": comuna_nombre,
        "descripcion": aviso.descripcion,
        "email": aviso.email,
        "celular": aviso.celular,
        "fotos": [{"nombre": f[0], "ruta": f[1]} for f in fotos],
        "contacto_nombre": contacto[0] if contacto else "No especificado",
        "contacto_id": contacto[1] if contacto else "",
        "comentarios": comentarios_db

    }

    session.close()
    return aviso_data

def get_avisos_por_dia():
    session = SessionLocal()
    resultado = session.query(
        func.date(aviso_adopcion.fecha_ingreso), func.count(aviso_adopcion.id)).group_by(
        func.date(aviso_adopcion.fecha_ingreso)).order_by(
        func.date(aviso_adopcion.fecha_ingreso)).all()
    session.close()
    return resultado

def get_avisos_por_tipo():
    session = SessionLocal()

    resultado = session.query(
        aviso_adopcion.tipo, func.count(aviso_adopcion.id)).group_by(
        aviso_adopcion.tipo).all()
    session.close()
    return resultado

def get_avisos_por_mes():

    session = SessionLocal()
    resultado = session.query(
        func.extract('month', aviso_adopcion.fecha_ingreso),aviso_adopcion.tipo,func.count(aviso_adopcion.id)
    ).group_by(
        func.extract('month', aviso_adopcion.fecha_ingreso),aviso_adopcion.tipo).order_by(
        func.extract('month', aviso_adopcion.fecha_ingreso)).all()
    session.close()
    return resultado
