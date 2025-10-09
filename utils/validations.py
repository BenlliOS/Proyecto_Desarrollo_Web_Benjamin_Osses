import re
import datetime

def validate_region(value):
    if value == "":
        #obligatorio
        return False
    return True
def validate_comuna(value):
    if value == "":
        #obligatorio
        return False
    return True

def validate_sector(value):
    if value == "":
        #opcional
        return True
    return len(value) <= 100

def validate_nombre(value):
    if value == "":
        #obligatorio
        return False
    return len(value) >= 3 and len(value) <= 200
        
def validate_email(value):
    if value == "":
        #obligatorio
        return False    
    return "@" in value and len(value) <= 100 

def validate_celular(value):
    if value == "":
        #opcional
        return True
    
    cel = r'^\+\d{3}\.\d{8}$'

    return bool(re.match(cel,value))



def validate_contacto(value):

    return True
    
def validate_tipo(value):
    if value == "":
        #obligatorio
        return False
    return True

def validate_cantidad(value):
    if value == "":
        #obligatorio
        return False
    if value.isdigit():
        return int(value) > 0
    return False

def validate_edad(value):
    if value == "":
        #obligatorio
        return False
    if value.isdigit():
        return int(value) > 0
    return False

def validate_unidad_edad(value):
    if value == "":
        #obligatorio
        return False
    return True

def validate_fecha_retiro(value):
    if value == "":
        return False
    fecha_retiro = datetime.datetime.strptime(value, "%Y-%m-%dT%H:%M")

    if datetime.datetime.now() <= fecha_retiro:
        return True
    return False
    

def validate_descripcion(value):
    return True

def validate_foto(value):
    if len(value) == 0 or len(value)>5:
        return False
    return True



def validate_form(region,comuna,sector,nombre,email,phone,contacto,tipo,cantidad,edad,unidad,fechaEntrega,descripcion,foto):

    return validate_region(region) and validate_comuna(comuna) and validate_sector(sector) and validate_nombre(nombre) and validate_email(email) and validate_celular(phone) and validate_contacto(contacto) and validate_tipo(tipo) and validate_cantidad(cantidad) and validate_edad(edad) and validate_unidad_edad(unidad) and validate_fecha_retiro(fechaEntrega) and validate_descripcion(descripcion) and validate_foto(foto)