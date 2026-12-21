# Casos de uso — Lotería Personalizada (chorroybuenas)

Complementa a [`contexto-negocio.md`](contexto-negocio.md) sin introducir reglas nuevas: cada caso cita las secciones del contexto en que se apoya (`§4`). Si un caso y el contexto se contradicen, manda el contexto.

Los casos marcados con 🔧 describen una regla ya definida que el sitio todavía no cumple (ver §17 del contexto): el caso dice cómo debe funcionar, no cómo funciona hoy.

Son 33 casos en 9 bloques. Formato de cada caso: actor, precondiciones, flujo principal, excepciones, resultado, estados afectados, notificaciones y auditoría. No se usa "Tareas generadas": el producto no tiene tablero de tareas.

Creado el 2026-10-06. El bloque 6 (loterías temáticas) se agregó ese mismo día (FEAT-17); hasta el 2026-10-07 se llamaron «loterías de temporada» (renombradas con FEAT-24, sin cambiar ningún flujo). El bloque 7 («Arma tus tableros») se agregó el 2026-10-22 (FEAT-53). El bloque 8 (cantador) se agregó el 2026-10-24 (FEAT-55). El bloque 9 (loterías colectivas) se agregó el 2026-10-24 (FEAT-56).

---

## Bloque 1 — Cuenta

### 1. Registrarse
- **Actor(es)**: Visitante.
- **Precondiciones**: No tener cuenta con ese correo.
- **Flujo principal**: (1) Elige registrarse con correo y contraseña, o con Google. (2) Con correo, recibe un mensaje para confirmar su cuenta. (3) Al confirmar, queda registrado y recibe sus tokens de bienvenida (§7).
- **Excepciones**: El correo ya está registrado: se le avisa. Si la cantidad de tokens de bienvenida no está configurada, la cuenta se crea igual, con saldo 0. El correo es de un dominio desechable: no se crea la cuenta y se le pide un correo personal (§3; 2026-10-26, FEAT-58).
- **Resultado**: Existe un usuario registrado con su saldo inicial.
- **Estados afectados**: Se crean el perfil y el saldo del usuario (§11).
- **Notificaciones**: Correo de confirmación de cuenta (§13).
- **Auditoría**: No.

### 2. Iniciar sesión
- **Actor(es)**: Usuario registrado.
- **Precondiciones**: Tener cuenta confirmada.
- **Flujo principal**: (1) Entra con correo y contraseña, o con Google. (2) Si en su navegador había cartas o tableros creados como visitante, se pasan a su cuenta (§4): a su primera lotería si está vacía o, si ya tenía cartas, a una lotería nueva; mientras tanto ve «Guardando tu lotería en tu cuenta…». (3) Llega a la página de esa lotería, ya guardada; si no había trabajo de visitante, a su panel con sus loterías. Si entró desde Comprar tokens o desde una lotería temática, se queda en esa página. _(2026-10-12, FEAT-41; antes llegaba siempre a su panel y todo iba a la primera lotería)_
- **Excepciones**: Credenciales incorrectas: se le avisa. Si alguna carta no se puede pasar a la cuenta, las demás se pasan igual, se le avisa cuántas faltaron y esas se reintentan en su siguiente visita; los tableros se pasan cuando ya están todas sus cartas. Si no se puede pasar ninguna, se le avisa y su lotería sigue en el navegador (2026-10-12, FEAT-41).
- **Resultado**: Sesión iniciada, con su trabajo previo de visitante ya en la nube.
- **Estados afectados**: Pueden crearse una lotería, cartas y tableros (§11).
- **Notificaciones**: Ninguna.
- **Auditoría**: No.

### 3. Recuperar la contraseña
- **Actor(es)**: Usuario registrado que olvidó su contraseña.
- **Precondiciones**: Tener cuenta con correo y contraseña.
- **Flujo principal**: (1) Pide recuperar su contraseña con su correo. (2) Recibe un enlace. (3) Al abrirlo, define una contraseña nueva.
- **Excepciones**: El enlace caducó: debe pedir otro.
- **Resultado**: La contraseña queda cambiada.
- **Estados afectados**: Ninguno del negocio.
- **Notificaciones**: Correo de recuperación (§13).
- **Auditoría**: No.

### 4. Editar el perfil
- **Actor(es)**: Usuario registrado.
- **Precondiciones**: Sesión iniciada.
- **Flujo principal**: (1) Desde su panel cambia su nombre, su foto de perfil o su contraseña. (2) El cambio se ve de inmediato en su panel y en la barra de navegación.
- **Excepciones**: La foto no es PNG, JPEG ni WebP: se rechaza. El nombre vacío no se guarda.
- **Resultado**: Perfil actualizado.
- **Estados afectados**: Perfil del usuario (§11).
- **Notificaciones**: Ninguna.
- **Auditoría**: No.

---

## Bloque 2 — Crear una lotería

### 5. Crear, renombrar o borrar una lotería
- **Actor(es)**: Usuario registrado. El visitante trabaja con una sola lotería, sin nombre, en su navegador (§3, §4).
- **Precondiciones**: Sesión iniciada.
- **Flujo principal**: (1) Crea una lotería nueva y le pone nombre, o elige una existente. (2) Puede renombrarla. (3) Puede borrarla, confirmando antes.
- **Excepciones**: El nombre vacío no se guarda.
- **Resultado**: La lotería existe, cambió de nombre o dejó de existir junto con sus cartas y tableros.
- **Estados afectados**: Lotería, y al borrar, sus cartas y tableros (§11).
- **Notificaciones**: Ninguna.
- **Auditoría**: No.

### 6. Agregar cartas
- **Actor(es)**: Visitante o usuario registrado.
- **Precondiciones**: Tener una lotería abierta.
- **Flujo principal**: (1) Sube una imagen, la ajusta y le pone título; o sube varias a la vez y revisa sus títulos. (2) Las cartas aparecen en la lotería. (3) Ve cuántas le faltan para el mínimo del modo elegido (§4).
- **Excepciones**: Título repetido en la misma lotería: se rechaza (§4). Título con emojis o letras de otros alfabetos: se rechaza (§4; 2026-10-09, FEAT-25). Formato o tamaño de imagen no permitido: se rechaza (§5).
- **Resultado**: La lotería tiene las cartas nuevas.
- **Estados afectados**: Cartas (§11). Para el visitante, se guardan en su navegador (§3).
- **Notificaciones**: Ninguna.
- **Auditoría**: No.

### 7. Editar o borrar una carta
- **Actor(es)**: Visitante o usuario registrado, sobre sus propias cartas.
- **Precondiciones**: La carta existe.
- **Flujo principal**: (1) Cambia el título o la imagen de una carta, o la borra. (2) Puede vaciar la lotería completa, confirmando antes.
- **Excepciones**: Título repetido: se rechaza (§4). Título con emojis o letras de otros alfabetos: se rechaza (§4; 2026-10-09, FEAT-25). No se puede vaciar la lotería mientras hay una transformación en lote en curso. Si la carta que se borra está en algún tablero guardado, la confirmación avisa que se borrarán los tableros de la lotería (§4; 2026-10-29, FEAT-60).
- **Resultado**: La carta cambió o dejó de existir. Si estaba en algún tablero, la lotería se queda sin tableros y hay que volver a armarlos.
- **Estados afectados**: Cartas y Tableros (§11).
- **Notificaciones**: Ninguna.
- **Auditoría**: No.

### 8. Elegir el modo de juego
- **Actor(es)**: Visitante o usuario registrado.
- **Precondiciones**: Tener una lotería abierta.
- **Flujo principal**: (1) Elige Clásico (4 × 4) o Kids (3 × 3). (2) El mínimo de cartas se ajusta: 24 en Clásico, 15 en Kids (§4).
- **Excepciones**: Ninguna.
- **Resultado**: La lotería queda en el modo elegido.
- **Estados afectados**: Lotería (§11).
- **Notificaciones**: Ninguna.
- **Auditoría**: No.

### 9. Generar tableros
- **Actor(es)**: Visitante o usuario registrado.
- **Precondiciones**: La lotería tiene al menos el mínimo de cartas de su modo (§4).
- **Flujo principal**: (1) Ve la cantidad de tableros sugerida y puede cambiarla (§4). (2) Genera los tableros. (3) Los revisa uno por uno. (4) Desde la vista previa puede revolverlos: se genera otra vez la misma cantidad, en el mismo modo; con sesión se le pide confirmar, porque reemplaza los tableros guardados (2026-10-11, FEAT-34). Con sesión, desde el 2026-10-25 (FEAT-57), los tableros se arman y se revuelven desde la página de la lotería, en una ventana donde elige cuántos; los de antes se reemplazan solo al confirmar la cantidad.
- **Excepciones**: Faltan cartas para el mínimo (24 en Clásico, 15 en Kids): no puede generar y se le dice cuántas faltan. Si pide más tableros distintos de los que sus cartas permiten, no todos saldrán diferentes. Más de 200 tableros: no se permite; se le dice que el máximo es 200 por lotería (§4; 2026-10-27, FEAT-58). Si algo falla al guardar los tableros nuevos, se quedan los de antes.
- **Resultado**: La lotería tiene sus tableros, armados al azar y sin repetidos (§4).
- **Estados afectados**: Tableros (§11).
- **Notificaciones**: Ninguna.
- **Auditoría**: No.

### 10. Descargar el PDF
- **Actor(es)**: Visitante o usuario registrado.
- **Precondiciones**: Hay tableros generados.
- **Flujo principal**: (1) Pide el PDF. (2) Recibe un archivo con los tableros con área de corte y la baraja completa para recortar (§5).
- **Excepciones**: Si la imagen de alguna carta no carga, se le avisa.
- **Resultado**: El usuario tiene el PDF. Es gratis y no requiere cuenta (§1, §5).
- **Estados afectados**: Ninguno.
- **Notificaciones**: Ninguna.
- **Auditoría**: No.

---

## Bloque 3 — Transformación con IA

### 11. Transformar una carta
- **Actor(es)**: Usuario registrado con al menos 1 token.
- **Precondiciones**: Sesión iniciada; la carta tiene imagen.
- **Flujo principal**: (1) Pide transformar la carta. (2) El servidor descuenta 1 token (§6). (3) Se genera la imagen en estilo de lotería tradicional. (4) La carta muestra la imagen nueva y conserva la original. (5) El saldo en pantalla se actualiza. Desde «Editar carta» (2026-10-11, FEAT-34) la ventana sigue abierta mientras se genera; al pedir otra versión, la nueva queda guardada en la carta al momento y, hasta cerrar la ventana, puede elegir quedarse con la anterior o con la foto original.
- **Excepciones**: La carta ya estaba transformada: se transforma de nuevo y cuesta otro token (§6). Sin sesión: no se le ofrece transformar (2026-10-11, FEAT-34) ni ve, en la pantalla de cartas, una invitación a crear su cuenta (2026-10-12, FEAT-40). Sin tokens: se le avisa y se le invita a comprar. La imagen no se pudo generar, o tardó demasiado: se le devuelve el token y se le avisa (§6). El filtro de contenido rechaza la foto: se le avisa y no se le cobra. Más de 10 transformaciones en un minuto: se le pide esperar (§6). Cierra la página mientras la IA trabaja: la carta queda transformada igual, porque el servidor guarda y aplica el resultado (§6; 2026-10-27, FEAT-58).
- **Resultado**: Carta transformada y 1 token menos; o carta sin cambios y saldo intacto.
- **Estados afectados**: Carta, saldo y uso (§11).
- **Notificaciones**: Ninguna.
- **Auditoría**: Se registra cada token gastado, con el usuario y la lotería (§11).

### 12. Transformar todas las cartas en lote
- **Actor(es)**: Usuario registrado con al menos 1 token.
- **Precondiciones**: La lotería tiene cartas sin transformar.
- **Flujo principal**: (1) Ve cuántas cartas se transformarán y cuántos tokens costará. (2) Inicia el lote. (3) Las cartas se transforman una por una, con el avance a la vista. (4) Al terminar ve cuántas se transformaron y cuántas se omitieron.
- **Excepciones**: Todas las cartas ya están transformadas: se le avisa. Los tokens no alcanzan para todas (2026-10-11, FEAT-34): se le dice cuántos faltan y puede comprar más o transformar solo las primeras para las que alcancen, en el orden de la baraja, viendo antes la cuenta de esas cartas; sin ningún token, solo puede comprar. El filtro de contenido rechaza una foto: esa se omite y el lote continúa (§6). Cualquier otro fallo (sin tokens, demasiadas solicitudes, error del servicio): el lote se detiene con su aviso; lo ya transformado se conserva. Cierra la página a mitad del lote: las cartas que ya terminó la IA quedan transformadas (§6; 2026-10-27, FEAT-58).
- **Resultado**: Las cartas transformadas con éxito quedan cobradas a 1 token cada una; las demás, sin cobro.
- **Estados afectados**: Cartas, saldo y uso (§11).
- **Notificaciones**: Ninguna.
- **Auditoría**: Igual que el caso 11.

### 13. Revertir una carta transformada
- **Actor(es)**: Usuario registrado.
- **Precondiciones**: La carta fue transformada con IA.
- **Flujo principal**: (1) Pide volver a la foto original; en «Editar carta», eligiendo «Foto original» y guardando (2026-10-11, FEAT-34). (2) Confirma, porque la versión con IA se borra. (3) La carta muestra de nuevo la original.
- **Excepciones**: Ninguna.
- **Resultado**: La carta vuelve a su foto original. No cuesta y no devuelve el token (§6).
- **Estados afectados**: Carta (§11).
- **Notificaciones**: Ninguna.
- **Auditoría**: No.

---

## Bloque 4 — Tokens

### 14. Comprar tokens
- **Actor(es)**: Usuario registrado.
- **Precondiciones**: Sesión iniciada.
- **Flujo principal**: (1) Elige un paquete, o una cantidad libre de 5 a 500 tokens (§8). (2) Si tiene un código promocional, lo escribe y ve el bono (§9). (3) Es enviado al pago de Mercado Pago. (4) Paga. (5) Vuelve al sitio y ve el resultado.
- **Excepciones**: Sin sesión: se le pide iniciar sesión. Pago cancelado o rechazado: vuelve sin tokens. Pago pendiente (efectivo o transferencia): se le avisa que se acreditará al confirmarse (§8). Cantidad libre menor a 5 tokens, o que con la oferta no llega a $10.00: no se permite; el mínimo de la cantidad libre sube solo (§8; 2026-10-26, FEAT-58).
- **Resultado**: Un pago iniciado. Los tokens llegan por el caso 15.
- **Estados afectados**: Ninguno hasta que el pago se aprueba.
- **Notificaciones**: Ninguna. El sitio no emite comprobante propio (§8, §13).
- **Auditoría**: No.

### 15. Acreditar un pago aprobado 🔧
- **Actor(es)**: El sistema, al recibir el aviso de Mercado Pago.
- **Precondiciones**: Existe un pago aprobado de una compra iniciada en el sitio.
- **Flujo principal**: (1) Llega el aviso de Mercado Pago. (2) El servidor consulta el pago directamente con Mercado Pago. (3) Comprueba que esté aprobado y que el monto pagado alcance el esperado (§8). (4) Suma los tokens al saldo del comprador y registra la compra.
- **Excepciones**: El mismo pago se avisa varias veces: se acredita una sola vez (§8). Pago no aprobado, o monto menor al esperado: no se acredita. Falla momentánea del servidor: Mercado Pago reintenta más tarde.
- **Resultado**: El comprador tiene sus tokens y la compra queda en su historial.
- **Estados afectados**: Saldo y compra (§11).
- **Notificaciones**: Si el pago estuvo pendiente (efectivo o transferencia) y se confirma después, correo al usuario avisando que sus tokens ya están disponibles (§13; por construir). En un pago inmediato, ninguna. Si el pago se cobró pero lo comprado no se pudo entregar, alerta por correo al administrador (§13; por construir; agregado el 2026-10-13, fase 3).
- **Auditoría**: Se registra la compra con tokens, monto, identificador del pago y promoción usada (§11).

### 16. Usar un código promocional
- **Actor(es)**: Usuario registrado.
- **Precondiciones**: Existe al menos un código vigente (§9). Sirve en cualquier compra, no solo en la primera.
- **Flujo principal**: (1) En la página de compra escribe el código y toca «Aplicar» (2026-10-26, FEAT-58). (2) Si es válido, ve el porcentaje de bono y el total de tokens que recibirá. (3) Compra (caso 14). (4) Al acreditarse el pago recibe los tokens del bono.
- **Excepciones**: Código inexistente, inactivo, vencido o aún no vigente: no se aplica y se le dice que ese código no da bono. Más de 5 códigos sin bono en una hora: se le dice que lo intente más tarde (§9; 2026-10-26, FEAT-58). Código ya usado por ese usuario: no se aplica (§9). Primera compra con código: se aplica solo el código (§9). El bono redondea a 0 tokens: el código no cuenta como usado.
- **Resultado**: La compra lleva el bono del código.
- **Estados afectados**: Compra (§11).
- **Notificaciones**: Ninguna.
- **Auditoría**: La compra registra qué promoción se usó.

### 17. Ver el historial y el saldo
- **Actor(es)**: Usuario registrado.
- **Precondiciones**: Sesión iniciada.
- **Flujo principal**: (1) En su panel ve su saldo, cuántos tokens ha recibido y gastado, y en qué loterías. (2) Abre su historial, donde están sus compras y, mezclados por fecha, los regalos de tokens que recibió: cantidad y fecha, sin motivo ni quién los dio (§7).
- **Excepciones**: Ninguna.
- **Resultado**: El usuario conoce su saldo y sus movimientos. Solo ve los suyos (§3, §12).
- **Estados afectados**: Ninguno.
- **Notificaciones**: Ninguna.
- **Auditoría**: No.

### 18. Revertir una compra devuelta 🔧
- **Actor(es)**: El sistema, al recibir el aviso de Mercado Pago.
- **Precondiciones**: Una compra ya acreditada se devuelve, o el banco del comprador la revierte.
- **Flujo principal**: (1) Llega el aviso de Mercado Pago. (2) El servidor consulta el pago y confirma que fue devuelto o revertido. (3) Descuenta del saldo del comprador los tokens de esa compra. (4) Marca la compra como devuelta (§8).
- **Excepciones**: El usuario ya gastó parte de esos tokens: su saldo queda en 0, nunca en negativo (§7, §8). El mismo aviso llega varias veces: se descuenta una sola vez.
- **Resultado**: El saldo ya no incluye los tokens de la compra devuelta.
- **Estados afectados**: Saldo y compra (§11).
- **Notificaciones**: Ninguna (§13).
- **Auditoría**: La compra queda marcada como devuelta.

---

## Bloque 5 — Administración

### 19. Gestionar promociones
- **Actor(es)**: Administrador.
- **Precondiciones**: Sesión iniciada como administrador.
- **Flujo principal**: (1) Ve todas las promociones. (2) Crea una de primera compra o de código, con su porcentaje y vigencia opcional. (3) La edita, la activa, la desactiva o la borra (§9).
- **Excepciones**: Un usuario que no es administrador no puede ver ni cambiar promociones (§12). Una oferta que deja algún pack activo por debajo de $10.00 no se guarda; el panel dice cuál (§9; 2026-10-26, FEAT-58).
- **Resultado**: La promoción queda creada, cambiada o eliminada.
- **Estados afectados**: Promoción (§11).
- **Notificaciones**: Ninguna.
- **Auditoría**: No.

### 20. Gestionar paquetes y precio por token
- **Actor(es)**: Administrador.
- **Precondiciones**: Sesión iniciada como administrador.
- **Flujo principal**: (1) Ve los paquetes. (2) Crea o edita un paquete: tokens, tokens de regalo, precio y si está activo. (3) Cambia el precio por token de la cantidad libre (§8).
- **Excepciones**: Las compras ya iniciadas conservan el precio con el que se crearon. Un pack con precio menor a $10.00, o que con la oferta vigente o programada queda por debajo, no se guarda (§8, §9; 2026-10-26, FEAT-58).
- **Resultado**: Los precios nuevos aplican a las compras siguientes.
- **Estados afectados**: Paquete y precio (§11).
- **Notificaciones**: Ninguna.
- **Auditoría**: No.

### 21. Regalar tokens 🔧
- **Actor(es)**: Administrador.
- **Precondiciones**: Sesión iniciada como administrador; el usuario destino existe.
- **Flujo principal**: (1) Busca al usuario en la lista de saldos. (2) Indica cuántos tokens regalar y, si quiere, un motivo. (3) El saldo del usuario sube y el regalo aparece en el historial de regalos (§7).
- **Excepciones**: Cantidad de 0 o negativa: se rechaza. Quien no es administrador no puede regalar (§3).
- **Resultado**: El usuario tiene más tokens.
- **Estados afectados**: Saldo (§11).
- **Notificaciones**: Correo al usuario avisando que recibió tokens (§13; por construir).
- **Auditoría**: Se registra quién regaló, a quién, cuánto, cuándo y el motivo si se escribió (§7).

### 22. Consultar compras, saldos y uso de la IA
- **Actor(es)**: Administrador.
- **Precondiciones**: Sesión iniciada como administrador.
- **Flujo principal**: (1) Ve las compras —de tokens y de loterías temáticas, distinguidas por tipo (§18)— y las transacciones de Mercado Pago, con filtros. (2) Ve los saldos de todos los usuarios y la lista general de regalos de tokens, del más reciente al más antiguo (§7). (3) Ve el uso de la IA por día, por usuario y por lotería, con su costo estimado (§10).
- **Excepciones**: Ninguna.
- **Resultado**: El administrador conoce el estado del negocio.
- **Estados afectados**: Ninguno.
- **Notificaciones**: Ninguna.
- **Auditoría**: No.

### 23. Cambiar los tokens de bienvenida
- **Actor(es)**: Administrador.
- **Precondiciones**: Sesión iniciada como administrador.
- **Flujo principal**: (1) Cambia la cantidad de tokens que recibe una cuenta nueva (§7).
- **Excepciones**: Un valor negativo se trata como 0.
- **Resultado**: Las cuentas creadas a partir de ese momento reciben la cantidad nueva. Las ya existentes no cambian.
- **Estados afectados**: Configuración (§11).
- **Notificaciones**: Ninguna.
- **Auditoría**: No.

---

## Bloque 6 — Loterías temáticas

Todos los casos de este bloque están por construir (§17, §18).

### 24. Ver el catálogo de loterías temáticas 🔧
- **Actor(es)**: Visitante o usuario registrado.
- **Precondiciones**: Ninguna.
- **Flujo principal**: (1) Abre «Temáticas». (2) Ve las loterías visibles ordenadas por temática, cada una con su temática, y puede filtrar por temática (desde el 2026-12-21, FEAT-68), con portada, modo, número de cartas y de tableros, y precio. (3) Abre una y ve su portada, sus cartas de muestra con marca de agua, qué incluye y su descripción (§18).
- **Excepciones**: No hay loterías visibles: se le avisa y se le ofrece crear su propia lotería. La lotería ya no es visible: se le avisa que ya no está disponible, salvo que la haya comprado.
- **Resultado**: La persona sabe qué puede comprar.
- **Estados afectados**: Ninguno.
- **Notificaciones**: Ninguna.
- **Auditoría**: No.

### 25. Comprar una lotería temática 🔧
- **Actor(es)**: Usuario registrado.
- **Precondiciones**: Sesión iniciada; la lotería es visible; la cuenta no la tiene ni tiene un pago en proceso por ella.
- **Flujo principal**: (1) En el detalle de la lotería pulsa «Comprar». (2) Es enviado al pago de Mercado Pago, con el precio que pone el servidor. (3) Paga. (4) Vuelve al sitio y ve el resultado. (5) Con el pago aprobado, la lotería queda en su cuenta (§18).
- **Excepciones**: Sin sesión: se le pide iniciar sesión y vuelve a la misma lotería. Pago cancelado o rechazado: no recibe nada y puede intentarlo de nuevo. Pago pendiente: la lotería aparece como «pago en proceso» y se entrega al confirmarse. Monto pagado menor al precio: no se entrega. Notificación repetida de Mercado Pago: no se registra dos veces. Tiene un pago en proceso de más de 3 días sin aviso: ya no bloquea y puede volver a comprar (§18; 2026-10-27, FEAT-58).
- **Resultado**: La cuenta tiene una compra aprobada de esa lotería.
- **Estados afectados**: Compra de lotería temática (§11).
- **Notificaciones**: Al usuario, ninguna (§13). Si el pago se cobró pero la lotería no se pudo entregar, alerta por correo al administrador (§13; por construir; agregado el 2026-10-13, fase 3).
- **Auditoría**: La compra queda registrada con su pago y su monto.

### 26. Descargar una lotería temática comprada 🔧
- **Actor(es)**: Usuario registrado.
- **Precondiciones**: Tener una compra aprobada de esa lotería.
- **Flujo principal**: (1) En Mi cuenta, o en el detalle de la lotería, pulsa «Descargar PDF». (2) Recibe el archivo. Puede repetirlo las veces que quiera (§18).
- **Excepciones**: Sin compra, o con el pago aún en proceso: no puede obtener el archivo. La lotería ya no es visible: la descarga sigue disponible para quien la compró.
- **Resultado**: El comprador tiene su PDF.
- **Estados afectados**: Ninguno.
- **Notificaciones**: Ninguna.
- **Auditoría**: No.

### 27. Gestionar temáticas 🔧
- **Actor(es)**: Administrador.
- **Precondiciones**: Sesión iniciada como administrador.
- **Flujo principal**: (1) Ve las temáticas. (2) Crea una con su nombre en español, su nombre en inglés si quiere, y su orden. (3) La edita, cambia su orden o la borra (§18).
- **Excepciones**: Una temática con loterías no se puede borrar. Quien no es administrador no puede crear ni cambiar temáticas (§12).
- **Resultado**: La temática queda creada, cambiada o eliminada.
- **Estados afectados**: Temática (§11).
- **Notificaciones**: Ninguna.
- **Auditoría**: No.

### 28. Gestionar loterías temáticas 🔧
- **Actor(es)**: Administrador.
- **Precondiciones**: Sesión iniciada como administrador; existe al menos una temática.
- **Flujo principal**: (1) Crea una lotería con su ficha y su precio. (2) Sube el PDF, la portada y las cartas de muestra; el sitio protege las imágenes. (3) Queda guardada como borrador desde que la empieza (2026-10-15, FEAT-48). (4) La publica, con fechas si quiere. (5) Después puede editarla, reemplazar sus archivos, despublicarla o borrarla (§18).
- **Flujo alterno — armar el PDF en el sitio** (2026-10-07, FEAT-23): en el paso 2, en vez de subir un PDF hecho, (a) sube por lote sus cartas ya terminadas, con el nombre dibujado; (b) el sitio las muestra completas, sin recortarlas, y le avisa cuáles no vienen en proporción 2:3 y si faltan o sobran respecto a 54; (c) genera los tableros; (d) marca las cartas de muestra; (e) guarda: el PDF, las muestras protegidas y los números de cartas y de tableros quedan en la ficha. Las cartas se guardan en privado, solo para el administrador, hasta que se borre la lotería (2026-10-15, FEAT-48; antes no se guardaban).
- **Flujo alterno — generar las cartas con IA** (2026-10-17, FEAT-50): en el paso 2 elige «Generar con IA»; (a) escribe el prompt general y pega la lista de cartas (número, nombre, escena) o usa la baraja tradicional; (b) genera una carta y la revisa; (c) rehace las que no le gustan, ajustando la escena o el prompt, y elige entre sus intentos (hasta 5); (d) puede marcar una carta como referencia de estilo para las demás; (e) genera de una vez las que faltan; (f) «Usar estas cartas» las deja como las cartas de la lotería y sigue en (c) del flujo anterior. Excepción: si una generación falla, se avisa en esa carta y se puede reintentar sin perder las demás. La baraja base (§18) se administra en Temáticas.
- **Excepciones**: Precio menor a $10.00 MXN: se rechaza. Lotería incompleta: no se puede publicar. Lotería con ventas: no se puede borrar, solo despublicar. Reemplazar el PDF de una lotería vendida: se le avisa que los compradores descargarán la versión nueva.
- **Resultado**: La lotería queda creada, cambiada, publicada, retirada o eliminada.
- **Estados afectados**: Lotería temática (§11).
- **Notificaciones**: Ninguna.
- **Auditoría**: No.

## Bloque 7 — Arma tus tableros

### 29. Armar tableros personalizados 🔧
- **Actor(es)**: Visitante o usuario registrado.
- **Precondiciones**: Ninguna.
- **Flujo principal**: (1) Abre «Arma tus tableros» (en el menú, «Crear» → «Arma tus tableros»). (2) Ve un tablero vacío y elige el modo, Clásico o Kids. (3) Elige sus cartas de la suerte casilla por casilla, tocándolas o arrastrándolas desde la baraja; si no quiere elegirlas todas, pulsa «Llenar al azar» y se llenan solo las vacías. (4) Si quiere más, agrega otro tablero, vacío o al azar (hasta 50); fija las cartas que quiere conservar y revuelve un tablero o todos. (5) Descarga el PDF con sus tableros (§19).
- **Flujo alterno — con sesión**: al poner la primera carta, lo armado se guarda como un juego en «Mis tableros de la suerte», de «Mi cuenta», donde puede abrir, renombrar, descargar o eliminar cada juego. Si armó tableros sin sesión, al entrar se le ofrece guardarlos en la cuenta.
- **Excepciones**: Hay casillas vacías al descargar: se le avisa cuántos tableros están incompletos y se le ofrece llenarlas al azar. Pone en un tablero una carta que ya está en él: las dos casillas se intercambian. Deja dos tableros iguales: se le avisa, sin impedírselo. Llega a 50 tableros: no se agregan más. Cambia de modo con cartas puestas: se le pide confirmación.
- **Resultado**: La persona tiene sus tableros en PDF para imprimir.
- **Estados afectados**: Juego de «Arma tus tableros», solo con sesión.
- **Notificaciones**: Ninguna.
- **Auditoría**: No.

## Bloque 8 — Cantador

### 30. Cantar una partida
- **Actor(es)**: Usuario registrado.
- **Precondiciones**: Tener una lotería con fotos con el mínimo de cartas de su modo (§4, §20). Usar un navegador con voz en español, salvo que la lotería tenga voz con IA.
- **Flujo principal**: (1) En su lotería guardada pulsa «Cantar»; el cantador se abre a pantalla completa (donde el navegador lo permite) y mantiene la pantalla encendida. (2) Elige el ritmo, si no quiere el tradicional (otro automático, «Personalizado» con sus tiempos o «Manual», §20), y pulsa «Empezar a cantar». (3) El cantador dice «Se va y se corre con…» y saca las cartas solas, al ritmo elegido, diciendo el título de cada una. (4) Cuando alguien grita «¡Lotería!», pausa y revisa las cartas cantadas: la tira de las últimas (en computadora, todas las cantadas a la derecha de la carta; 2026-10-28, FEAT-59), «Anterior» y «Siguiente», o «Ver todas». (5) Sigue cantando, o empieza una partida nueva.
- **Flujo alterno — cantar a mano** 🔧: eligió «Manual»; tras «Se va y se corre con…» nada corre solo: con «Siguiente carta» o → saca y canta cada carta, y con «Anterior» o ← regresa por las cantadas. No puede sacar otra mientras suena la anterior (§20; 2026-10-28, FEAT-59).
- **Flujo alterno — voz con IA** 🔧: en el cantador pulsa «Mejorar la voz», escucha y escoge una de las voces (8 mexicanas, §20), ve el costo (10 tokens hasta 60 cartas y 2 más por cada 10 cartas extra, §20) y su saldo, y confirma; la voz escogida ya no se puede cambiar; se espera a que termine de prepararse la voz (no se puede empezar antes) y desde ese momento la lotería se canta con la voz con IA (§20). Sin saldo suficiente, se le lleva a comprar tokens.
- **Flujo alterno — ampliar la voz** 🔧: la lotería creció después de pagar la voz y pasa de las cartas cubiertas; las de más se dicen con la voz del navegador y el cantador ofrece «Ampliar la voz» con su costo; solo se cobra si acepta (§20; 2026-10-26, FEAT-58).
- **Excepciones**: Faltan cartas: el botón «Cantar» sale apagado con el motivo. El navegador no tiene voz en español: no se puede cantar y se le dice en qué navegadores sí; si la lotería tiene voz con IA, sí se canta con sus audios y las cartas cuyo audio falló salen sin voz. La lotería no es suya o no existe: se le dice que no se encontró. Se acaba la baraja: se le avisa y se le ofrece una partida nueva. La lotería ya usó sus audios gratis (cartas + 10) o se pidieron más de 20 regeneraciones en un minuto: esa carta se dice con la voz del navegador (§20; 2026-10-26, FEAT-58). El servicio de voz no tiene cupo para la lotería: no se cobra y se avisa que la voz con IA no está disponible por ahora 🔧 (§20; 2026-10-26, FEAT-58).
- **Resultado**: La partida se juega sin recortar la baraja.
- **Estados afectados**: Ninguno en la cuenta; la partida en curso se guarda en el navegador. Con voz con IA: el saldo, el uso de tokens y los audios de las cartas (§11).
- **Notificaciones**: Ninguna.
- **Auditoría**: Solo el cobro de la voz con IA, como todo uso de tokens.


## Bloque 9 — Loterías colectivas

### 31. Invitar a subir fotos 🔧
- **Actor(es)**: Usuario registrado, dueño de la lotería (organizador).
- **Precondiciones**: Tener una lotería guardada en su cuenta.
- **Flujo principal**: (1) En su lotería (U2) pulsa «Invitar a subir fotos». (2) Ve el enlace y lo copia o lo comparte por WhatsApp con un mensaje ya escrito. (3) La lotería queda como «Colectiva» en Mi cuenta y en la lotería (§21).
- **Flujo alterno — dejar de compartir o cambiar el enlace**: en la misma ventana pulsa «Dejar de compartir» (antes «Cerrar enlace»; 2026-10-25, FEAT-57) y nadie más puede unirse ni subir, aunque quienes ya participan siguen viendo las cartas; o «Generar enlace nuevo», y el anterior deja de servir. Con el enlace cerrado, «Volver a compartir» abre uno nuevo. Ya colectiva, el botón de la lotería dice «Compartida · N» o «Compartida · cerrada».
- **Excepciones**: Alguien abre un enlace cerrado, reemplazado o inventado: se le dice que ya no sirve.
- **Resultado**: La lotería tiene un enlace abierto para que otras personas suban fotos.
- **Estados afectados**: Invitación de lotería (§11).
- **Notificaciones**: Ninguna.
- **Auditoría**: No.

### 32. Unirse a una lotería y subir fotos 🔧
- **Actor(es)**: Visitante o usuario registrado que recibió el enlace (invitado).
- **Precondiciones**: El enlace está abierto.
- **Flujo principal**: (1) Abre el enlace y ve el nombre de la lotería, quién la organiza (si su cuenta tiene nombre; nunca el correo) y cuántas cartas lleva. (2) Pulsa «Entrar para subir fotos»; si no tiene sesión, crea su cuenta (recibe sus tokens de bienvenida) o entra; si la crea con correo, al confirmarlo regresa al enlace y pulsa «Entrar» otra vez. (3) Queda como invitado y llega a la lotería, donde ve todas las cartas y quién subió cada una. (4) Pulsa «Subir fotos», lee el aviso de contenido permitido, elige sus fotos y les pone título. (5) Las fotos entran al final de la baraja con su número (§4, §21).
- **Flujo alterno — volver después**: en Mi cuenta abre la lotería desde «Loterías donde participo» y sube más fotos.
- **Excepciones**: Enlace cerrado o inventado: se le dice y se le ofrece ir a Inicio. Ya era invitado: entra directo, sin duplicarse. Es el organizador: llega a su lotería. Título repetido o con emojis: se rechaza con el mensaje de siempre. El organizador cierra el enlace mientras sube: lo ya subido se queda y ya no se aceptan más; sigue viendo la lotería sin «Subir fotos». Lo quitaron: ya no puede abrir la lotería, y si abre el enlace se le dice que ya no puede unirse, aunque el enlace siga abierto (§21). Ya subió 60 fotos a esa lotería: no se le dejan preparar más y se le dice que llegó al máximo por invitado; si sube muchas seguidas, las que pasan de 10 por minuto esperan solas y entran después (§21; 2026-10-26, FEAT-58).
- **Resultado**: Las fotos del invitado son cartas de la lotería del organizador.
- **Estados afectados**: Invitado de lotería y cartas (§11); con cuenta nueva, también su saldo de bienvenida.
- **Notificaciones**: Ninguna; el organizador ve el contador «N fotos nuevas».
- **Auditoría**: No.

### 33. Administrar lo que subieron los invitados 🔧
- **Actor(es)**: Usuario registrado, dueño de la lotería (organizador).
- **Precondiciones**: Tener una lotería colectiva con fotos de invitados.
- **Flujo principal**: (1) En Mi cuenta ve «N fotos nuevas» en la lotería y la abre; el contador se borra. (2) Ve en cada carta quién la subió. (3) Cambia títulos, borra cartas (los números se recorren, §4) o las transforma con IA con sus propios tokens.
- **Flujo alterno — quitar a un invitado**: abre la ventana de compartir («Compartida · N»; hasta el 2026-10-25 era una ventana «Invitados» aparte, FEAT-57), ve cuántas fotos subió cada uno y pulsa «Quitar»; el invitado pierde el acceso y sus fotos se quedan (§21).
- **Flujo alterno — borrar las fotos de un invitado**: en la misma ventana pulsa «Borrar fotos» en el renglón del invitado y confirma; sus cartas salen de la lotería y de los tableros, y el invitado sigue participando (§21; 2026-10-26, FEAT-58).
- **Excepciones**: Sin tokens para la IA: igual que en sus propias cartas (§6). El invitado borró su cuenta: sus fotos se quedan.
- **Resultado**: La lotería queda como el organizador la quiere.
- **Estados afectados**: Cartas, invitado de lotería (§11); con IA, el saldo y el uso de tokens.
- **Notificaciones**: Ninguna.
- **Auditoría**: Solo el cobro de la IA, como todo uso de tokens.
