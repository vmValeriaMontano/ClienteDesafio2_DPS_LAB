// Antes: app.get('/productos', verificarToken, (req, res) => { ... })
// Ahora (sin protección):

app.get('/productos', (req, res) => {
  res.json(db.productos);
});

app.get('/productos/:id', (req, res) => {
  const producto = db.productos.find(p => p.id === req.params.id);
  producto ? res.json(producto) : res.status(404).send("No encontrado");
});

app.put('/productos/:id', (req, res) => {
  const { cantidad } = req.body;
  const producto = db.productos.find(p => p.id === req.params.id);
  
  if (producto) {
    if (producto.stock - cantidad < 0) {
      return res.status(400).json({ mensaje: "Stock insuficiente" });
    }
    producto.stock -= cantidad;
    res.json(producto);
  }
});