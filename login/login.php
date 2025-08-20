<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Login</title>
    <link rel="stylesheet" href="../proyecto final/estilo/estilos.css">
</head>
<body>

    <h2 style="text-align:center; margin-top:50px;">Iniciar Sesión</h2>
    <form action="procesar_login.php" method="POST" style="max-width:400px; margin:auto;">
        <label for="usuario">Usuario:</label><br>
        <input type="text" id="usuario" name="usuario" required><br><br>

        <label for="clave">Contraseña:</label><br>
        <input type="password" id="clave" name="clave" required><br><br>

        <button type="submit">Entrar</button>
    </form>

</body>
</html>