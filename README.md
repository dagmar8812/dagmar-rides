# UrbanRyd · Respaldo cifrado

Esta rama almacena archivos cifrados con age. No publica la aplicación. Las versiones 7.1, 7.2, 7.2 R2, 7.2 R3 y 7.2.1 se conservan en versions/7.2.1-historial. Cada carpeta nueva contiene una versión independiente.

Para recuperar una copia, usa setup/recuperar.mjs del paquete privado o concatena los archivos partNNN en orden numérico, verifica el SHA-256 de manifest.json y descifra el resultado con age. El resultado es un paquete Git que puedes clonar con git clone. En el historial inicial, descifra también update000 y aplica el paquete incremental sobre main con git fetch y git merge --ff-only FETCH_HEAD. Mantén la clave de recuperación fuera de este repositorio.
