from flask import Flask, request, jsonify
from config import get_connection
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

#----------------------
# REGISTER
#----------------------
@app.route('/register', methods=['POST'])
def register():
    data = request.get_json(force=True)

    print("DATA RECIBIDA:", data)

    if not data:
        return jsonify({'error': 'No se recibieron datos'}), 400

    nombre = data.get('nombre')
    correo = data.get('correo')   
    password = data.get('password')

    if not nombre or not correo or not password:
        return jsonify({'error': 'Faltan campos'}), 400

    conn = get_connection()
    cursor = conn.cursor()

    try:
        cursor.execute(
            "INSERT INTO usuarios (nombre, correo, password) VALUES (?, ?, ?)",  
            (nombre, correo, password)
        )
        conn.commit()
        return jsonify({'mensaje': 'Usuario registrado correctamente'}), 201

    except Exception as e:
        return jsonify({'error': str(e)}), 500

    finally:
        conn.close()

#----------------------
#LOGIN
#----------------------
@app.route('/login', methods=['POST'])
def login():
    data = request.get_json(force=True)

    correo = data.get('correo')
    password = data.get('password')

    if not correo or not password:
        return jsonify({'error': 'Faltan datos'}), 400

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute(
        "SELECT * FROM usuarios WHERE correo = ?",
        (correo,)
    )
    user = cursor.fetchone()
    conn.close()


    if not user:
        return jsonify({'error': 'Usuario no registrado'}), 404
    
    if user[3] != password:  # índice de password
        return jsonify({'error': 'Contraseña incorrecta'}), 401

    return jsonify({'mensaje': 'Login exitoso'}), 200

# ----------------------
# OBTENER PIZZAS
# ----------------------
@app.route('/pizzas', methods=['GET'])
def obtener_pizzas():

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM pizzas")

    pizzas = []

    for row in cursor.fetchall():
        pizzas.append({
            'id': row[0],
            'nombre': row[1],
            'precio': float(row[2]),
            'imagen': row[3]
        })

    conn.close()

    return jsonify(pizzas)

# ----------------------
# CREAR PIZZA
# ----------------------
@app.route('/pizzas', methods=['POST'])
def crear_pizza():

    data = request.get_json(force=True)

    nombre = data.get('nombre')
    precio = data.get('precio')
    imagen = data.get('imagen')

    if not nombre or not precio or not imagen:
        return jsonify({'error': 'Faltan campos'}), 400

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute(
        "INSERT INTO pizzas (nombre, precio, imagen) VALUES (?, ?, ?)",
        (nombre, precio, imagen)
    )

    conn.commit()
    conn.close()

    return jsonify({'mensaje': 'Pizza creada'}), 201

# ----------------------
# EDITAR PIZZA
# ----------------------
@app.route('/pizzas/<int:id>', methods=['PUT'])
def editar_pizza(id):

    data = request.get_json(force=True)

    nombre = data.get('nombre')
    precio = data.get('precio')
    imagen = data.get('imagen')

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute(
        """
        UPDATE pizzas
        SET nombre = ?, precio = ?, imagen = ?
        WHERE id = ?
        """,
        (nombre, precio, imagen, id)
    )

    conn.commit()
    conn.close()

    return jsonify({'mensaje': 'Pizza actualizada'})

# ----------------------
# ELIMINAR PIZZA
# ----------------------
@app.route('/pizzas/<int:id>', methods=['DELETE'])
def eliminar_pizza(id):

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute(
        "DELETE FROM pizzas WHERE id = ?",
        (id,)
    )

    conn.commit()
    conn.close()

    return jsonify({'mensaje': 'Pizza eliminada'})

# ----------------------
# AGREGAR AL CARRITO
# ----------------------
@app.route('/carrito', methods=['POST'])
def agregar_carrito():

    data = request.get_json(force=True)

    usuario = data.get('usuario')
    pizza_id = data.get('pizza_id')
    nombre = data.get('nombre')
    precio = float(data.get('precio'))
    cantidad = data.get('cantidad')
    imagen = data.get('imagen')

    conn = get_connection()
    cursor = conn.cursor()

    # VERIFICAR SI EXISTE
    cursor.execute(
        """
        SELECT id, cantidad, precio_unitario
        FROM carrito
        WHERE usuario = ? AND pizza_id = ?
        """,
        (usuario, pizza_id)
    )

    existente = cursor.fetchone()

    # SI EXISTE
    if existente:

        nueva_cantidad = existente[1] + 1

        nuevo_precio =nueva_cantidad * float(existente[2])

        cursor.execute(
            """
            UPDATE carrito
            SET cantidad = ?, precio = ?
            WHERE id = ?
            """,
            (
                nueva_cantidad,
                nuevo_precio,
                existente[0]
            )
        )

    # SI NO EXISTE
    else:

        cursor.execute(
            """
            INSERT INTO carrito
            (
                usuario,
                pizza_id,
                nombre,
                precio,
                precio_unitario,
                cantidad,
                imagen
            )
            VALUES (?, ?, ?, ?, ?, ?, ?)
            """,
            (
                usuario,
                pizza_id,
                nombre,
                precio,
                precio,
                cantidad,
                imagen
            )
        )

    conn.commit()
    conn.close()

    return jsonify({
        'mensaje': 'Producto agregado'
    }), 201


# ----------------------
# OBTENER CARRITO
# ----------------------
@app.route('/carrito/<usuario>', methods=['GET'])
def obtener_carrito(usuario):

    conn = get_connection()
    cursor = conn.cursor()

    print("USUARIO RECIBIDO:", usuario)

    cursor.execute(
        """
        SELECT id, nombre, precio, cantidad, imagen
        FROM carrito
        WHERE usuario = ?
        """,
        (usuario,)
    )

    rows = cursor.fetchall()

    print("DATOS DEL CARRITO:", rows)

    productos = []

    for row in rows:

        productos.append({
            "id": row[0],
            "nombre": row[1],
            "precio": float(row[2]),
            "cantidad": row[3],
            "imagen": row[4]
        })

    conn.close()

    return jsonify(productos)



# ----------------------
# SUMAR CANTIDAD
# ----------------------
@app.route('/carrito/sumar/<int:id>', methods=['PUT'])
def sumar_carrito(id):

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute(
        """
        SELECT cantidad, precio_unitario
        FROM carrito
        WHERE id = ?
        """,
        (id,)
    )

    producto = cursor.fetchone()

    if not producto:

        conn.close()

        return jsonify({
            'error': 'Producto no encontrado'
        }), 404

    nueva_cantidad = producto[0] + 1

    nuevo_precio =nueva_cantidad * float(producto[1])

    cursor.execute(
        """
        UPDATE carrito
        SET cantidad = ?, precio = ?
        WHERE id = ?
        """,
        (
            nueva_cantidad,
            nuevo_precio,
            id
        )
    )

    conn.commit()
    conn.close()

    return jsonify({
        'mensaje': 'Cantidad aumentada'
    })


# ----------------------
# RESTAR DEL CARRITO
# ----------------------
@app.route('/carrito/restar/<int:id>', methods=['PUT'])
def restar_carrito(id):

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute(
        """
        SELECT cantidad, precio_unitario
        FROM carrito
        WHERE id = ?
        """,
        (id,)
    )

    producto = cursor.fetchone()

    if not producto:

        conn.close()

        return jsonify({
            'error': 'Producto no encontrado'
        }), 404

    cantidad_actual = producto[0]

    # ELIMINAR
    if cantidad_actual <= 1:

        cursor.execute(
            """
            DELETE FROM carrito
            WHERE id = ?
            """,
            (id,)
        )

    # RESTAR
    else:

        nueva_cantidad = cantidad_actual - 1

        nuevo_precio = nueva_cantidad * float(producto[1])

        cursor.execute(
            """
            UPDATE carrito
            SET cantidad = ?, precio = ?
            WHERE id = ?
            """,
            (
                nueva_cantidad,
                nuevo_precio,
                id
            )
        )

    conn.commit()
    conn.close()

    return jsonify({
        'mensaje': 'Cantidad actualizada'
    })

# ----------------------
# CONFIRMAR PEDIDO
# ----------------------
@app.route('/confirmar-pedido', methods=['POST'])
def confirmar_pedido():

    data = request.get_json(force=True)

    usuario = data.get('usuario')

    conn = get_connection()
    cursor = conn.cursor()

    # OBTENER CARRITO DEL USUARIO
    cursor.execute(
        """
        SELECT *
        FROM carrito
        WHERE usuario = ?
        """,
        (usuario,)
    )

    carrito = cursor.fetchall()

    if not carrito:
        return jsonify({
            'error': 'Carrito vacío'
        }), 400

    # CALCULAR TOTAL
    total = sum(float(item[4]) for item in carrito)

    # CREAR PEDIDO
    cursor.execute(
        """
        INSERT INTO pedidos (usuario, total)
        VALUES (?, ?)
        """,
        (usuario, total)
    )

    conn.commit()

    # OBTENER ID DEL PEDIDO
    cursor.execute("SELECT @@IDENTITY")

    pedido_id = cursor.fetchone()[0]

    # INSERTAR DETALLES
    for item in carrito:

        cursor.execute(
            """
            INSERT INTO pedido_detalle (

                pedido_id,
                pizza_id,
                nombre,
                cantidad,
                precio,
                imagen

            )
            VALUES (?, ?, ?, ?, ?, ?)
            """,
            (
                pedido_id,
                item[2],  # pizza_id
                item[3],  # nombre
                item[5],  # cantidad
                item[4],  # precio
                item[6]   # imagen
            )
        )

    # VACIAR CARRITO
    cursor.execute(
        """
        DELETE FROM carrito
        WHERE usuario = ?
        """,
        (usuario,)
    )

    conn.commit()

    conn.close()

    return jsonify({
        'mensaje': 'Pedido confirmado 🍕'
    })

# ----------------------
# OBTENER PEDIDOS
# ----------------------
@app.route('/pedidos', methods=['GET'])
def obtener_pedidos():

    conn = get_connection()

    cursor = conn.cursor()

    cursor.execute(
        """
        SELECT *
        FROM pedidos
        ORDER BY fecha DESC
        """
    )

    pedidos = []

    for row in cursor.fetchall():

        pedidos.append({

            'id': row[0],
            'usuario': row[1],
            'total': float(row[2]),
            'estado': row[3],
            'fecha': row[4]

        })

    conn.close()

    return jsonify(pedidos)

# ----------------------
# CAMBIAR ESTADO PEDIDO
# ----------------------
@app.route('/pedidos/<int:id>', methods=['PUT'])
def cambiar_estado_pedido(id):

    try:

        data = request.get_json(force=True)

        estado = data.get('estado')

        print("ID:", id)
        print("ESTADO:", estado)

        conn = get_connection()

        cursor = conn.cursor()

        query = """
        UPDATE pedidos
        SET estado = ?
        WHERE id = ?
        """

        cursor.execute(query, (estado, id))

        conn.commit()

        print("FILAS AFECTADAS:", cursor.rowcount)

        conn.close()

        return jsonify({
            'mensaje': 'Estado actualizado 🔥'
        })

    except Exception as e:

        print("ERROR:", str(e))

        return jsonify({
            'error': str(e)
        }), 500
    
# ----------------------
# OBTENER PEDIDOS USUARIO
# ----------------------
@app.route('/pedidos/<usuario>', methods=['GET'])
def obtener_pedidos_usuario(usuario):

    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute(
        """
        SELECT *
        FROM pedidos
        WHERE usuario = ?
        ORDER BY id DESC
        """,
        (usuario,))

    pedidos = []

    for row in cursor.fetchall():
        pedidos.append({
            'id': row[0],
            'usuario': row[1],
            'total': float(row[2]),
            'estado': row[3],
            'fecha': row[4]
        })

    conn.close()
    return jsonify(pedidos)

# ----------------------
# CAMBIAR PASSWORD
# ----------------------
@app.route('/cambiar-password', methods=['PUT'])
def cambiar_password():
    data = request.get_json(force=True)
    correo = data.get('correo')
    password = data.get('password')
    if not correo or not password:

        return jsonify({
            'error': 'Faltan datos'
        }), 400

    conn = get_connection()
    cursor = conn.cursor()
    # VERIFICAR USUARIO
    cursor.execute(
        """
        SELECT * FROM usuarios
        WHERE correo = ?
        """,
        (correo,)
    )

    usuario = cursor.fetchone()
    if not usuario:
        conn.close()
        return jsonify({
            'error': 'Usuario no encontrado'
        }), 404

    # ACTUALIZAR PASSWORD
    cursor.execute(
        """
        UPDATE usuarios
        SET password = ?
        WHERE correo = ?
        """,
        (password, correo)
    )

    conn.commit()
    conn.close()
    return jsonify({
        'mensaje': 'Contraseña actualizada correctamente :D'})


if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)