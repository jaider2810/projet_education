# Backend colegio - Flask + MySQL + MongoDB

## Lo que corregí
- Añadí un `.env.example` que faltaba.
- Aclaré los comandos para Linux/macOS, PowerShell y CMD.
- El script SQL crea la base `school_platform`.
- El script Mongo usa la base `school_platform_nosql`.

## 1) Entrar a la carpeta del proyecto
```bash
cd school_backend
```

## 2) Crear entorno virtual e instalar dependencias

### Linux / macOS
```bash
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
```

### Windows PowerShell
```powershell
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
```

### Windows CMD
```cmd
python -m venv venv
venv\Scripts\activate.bat
pip install -r requirements.txt
copy .env.example .env
```

## 3) Editar `.env`
Pon tu contraseña real de MySQL en `DB_PASSWORD`.

Ejemplo:
```env
DB_USER=root
DB_PASSWORD=1234
DB_HOST=localhost
DB_PORT=3306
DB_NAME=school_platform
MONGO_URI=mongodb://localhost:27017/school_platform_nosql
```

## 4) Crear la base MySQL

### Opción A: desde terminal Linux / macOS / Git Bash
```bash
mysql -u root -p < schema.sql
```

### Opción B: Windows PowerShell
```powershell
Get-Content .\schema.sql | mysql -u root -p
```

### Opción C: dentro del cliente MySQL
```sql
source schema.sql;
```

Si `source schema.sql;` no encuentra el archivo, usa la ruta completa.

## 5) Inicializar MongoDB

### Opción A: shell moderna
```bash
mongosh mongodb://localhost:27017/school_platform_nosql mongodb_seed.js
```

### Opción B: abrir `mongosh` y pegar el contenido del archivo
```javascript
load("mongodb_seed.js")
```

## 6) Ejecutar el backend
```bash
python run.py
```

El backend debería quedar disponible en:
```text
http://127.0.0.1:5000/api/health
```

## 7) Prueba rápida
```bash
curl http://127.0.0.1:5000/api/health
```

Respuesta esperada:
```json
{
  "message": "Backend Flask funcionando correctamente",
  "status": "ok"
}
```

## Problemas comunes

### `mysql: command not found`
MySQL no está instalado o no está en el PATH.

### `Access denied for user 'root'@'localhost'`
La contraseña de MySQL no coincide. Corrige `DB_PASSWORD` en `.env`.

### `mongosh: command not found`
MongoDB Shell no está instalado.

### `No module named ...`
No activaste el entorno virtual o faltó `pip install -r requirements.txt`.
