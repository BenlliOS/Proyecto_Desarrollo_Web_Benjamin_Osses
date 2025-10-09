from flask import Flask, request, render_template, redirect, url_for, session, jsonify 
from utils.validations import *

from database.db import *
import os
from werkzeug.utils import secure_filename



def guardar_foto(archivos_foto):

    lista_archivo_ruta = []
    lista_archivo_nombre = []
    for archivo in archivos_foto:
        if archivo and archivo.filename != "":
            archivo_nombre = secure_filename(archivo.filename)
            ruta_completa = os.path.join(app.config["UPLOAD_FOLDER"], archivo_nombre)
            archivo.save(ruta_completa)

            lista_archivo_ruta.append(ruta_completa)
            lista_archivo_nombre.append(archivo_nombre)
    
    return (lista_archivo_ruta,lista_archivo_nombre)

UPLOAD_FOLDER = 'static/uploads'

app = Flask(__name__)
app.secret_key = "secret_key"
app.config["UPLOAD_FOLDER"] = UPLOAD_FOLDER

@app.route("/")
def index():
    avisos = get_5_avisos()
    data = []
    if avisos:
        for List in avisos:
            if List["unidad[a or m]"] == "a":
                unidad_convertida = "años"
            elif List["unidad[a or m]"] == "m":
                unidad_convertida = "meses"
            else:
                unidad_convertida = None
            data.append({
                "fecha_ingreso": List["fecha_ingreso"],
                "sector": List["sector"],
                "cantidad": List["cantidad"],
                "tipo": List["tipo[gato or perro]"],
                "edad": List["edad"],
                "unidad": unidad_convertida,
                "comuna": List["comuna"],
                "foto_nombre": List["foto[nombre,ruta]"][0],
                "foto_ruta": List["foto[nombre,ruta]"][1]
            })
        return render_template("auth/index.html", data=data)
    else:
        return render_template("auth/index.html", data=data)


@app.route("/agregar_aviso", methods = ["GET","POST"])
def agregar_aviso():

    regiones = get_regiones()

    comunas_dict ={}
    for region in regiones:
        comunas_dict[region] = get_comunas(region)

    if request.method == "POST":

        error = "" 

        region = request.form.get("region")
        comuna = request.form.get("comuna")
        sector = request.form.get("sector")
        nombre = request.form.get("nombre")
        email = request.form.get("email")
        phone = request.form.get("phone")
        contacto = request.form.get("contacto")
        identificador = request.form.get("identificador")
        tipo = request.form.get("tipo")
        cantidad = request.form.get("cantidad")
        edad = request.form.get("edad")
        unidad = request.form.get("unidad")
        fechaEntrega = request.form.get("fechaEntrega")
        descripcion = request.form.get("descripcion")
        foto = request.files.getlist("foto")
        if not validate_cantidad(cantidad):
            error+= ", cantidad"
        if not validate_celular(phone):
            error+= ", celular"
        if not validate_comuna(comuna):
            error+= ", comuna"
        if not validate_contacto(contacto):
            error+= ", contacto"
        if not validate_descripcion(descripcion):
            error += ", descripcion"
        if not validate_edad(edad):
            error+= ", edad"
        if not validate_email(email):
            error += ", email"
        if not validate_fecha_retiro(fechaEntrega):
            error += ", fecha Entrega"
        if not validate_foto(foto):
            error += ", fotos"
        if not validate_nombre(nombre):
            error += ", nombre"
        if not validate_region(region):
            error +=", region"
        if not validate_sector(sector):
            error += ", sector"
        if not validate_tipo(tipo):
            error += ",tipo"
        if not validate_unidad_edad(unidad):
            error += ", unidad"        
        if validate_form(region,comuna,sector,nombre,email,phone,contacto,tipo,cantidad,edad,unidad,fechaEntrega,descripcion,foto):
            (lista_archivo_ruta,lista_archivo_nombre) = guardar_foto(foto)

            crear_aviso(
                        comuna,
                        nombre,
                        email,
                        tipo,
                        cantidad,
                        edad,
                        unidad,
                        fechaEntrega,
                        lista_archivo_ruta,
                        lista_archivo_nombre,
                        sector,
                        phone,
                        contacto,
                        identificador,
                        descripcion)
            return redirect(url_for("index"))
        
        error ="Uno de los campos no es válido: " + error[1:]
        return render_template("auth/agregar_aviso.html",errores=error, regiones=regiones,comunas = comunas_dict)
    
    else: 




        return render_template("auth/agregar_aviso.html", regiones=regiones,comunas = comunas_dict)


        
@app.route("/lista_de_avisos")
def lista_de_avisos():

    page = request.args.get('page', 1, type=int)
    PER_PAGE = 5 


    avisos = get_paginated_avisos(page=page)
    total_avisos = get_aviso_count()


    total_pages = (total_avisos + PER_PAGE - 1) // PER_PAGE

    data = []
    if avisos:
        for List in avisos:
            if List["unidad[a or m]"] == "a":
                unidad_convertida = "años"
            elif List["unidad[a or m]"] == "m":
                unidad_convertida = "meses"
            else:
                unidad_convertida = None
            
            foto_data = List.get("foto[nombre,ruta]")
            contacto_data = List.get("contacto[nombre,id]")

            data.append({
                "nombre":List["nombre"],
                "fecha_ingreso": List["fecha_ingreso"],
                "fecha_entrega":List["fecha_entrega"],
                "sector": List["sector"],
                "cantidad": List["cantidad"],
                "tipo": List["tipo[gato or perro]"],
                "edad": List["edad"],
                "unidad": unidad_convertida,
                "comuna": List["comuna"],
                "foto_nombre": foto_data[0] if foto_data else "default.jpg",
                "foto_ruta": foto_data[1] if foto_data else "",
                "contacto_nombre": contacto_data[0] if contacto_data else "No especificado",
                "contacto_id": contacto_data[1] if contacto_data else ""
            })


    return render_template("auth/Lista_de_avisos.html",
                           data=data,
                           page=page,
                           total_pages=total_pages)

@app.route("/estadistica")
def estadistica():
    return render_template("auth/Estadistica.html")

if __name__ == "__main__":
    app.run(debug=True)