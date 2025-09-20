// Simulación de una base de datos
const carros = [
    { id: 1, marca: 'Toyota' },
    { id: 2, marca: 'Honda' },
    { id: 3, marca: 'Ford' },
];

//Lista de controladores para la entidad "Carro"
const index = (req, res) => {
    res.render('habitacion27/index27', { carros });
};

// Muestra detalles de un carro específico
const show = (req, res) => {
    const { id } = req.params;
    const carro = carros.find(carro => carro.id == id);
    if (!carro) {
        return res.status(404).send('Carro no encontrado');
    }
    res.render('habitacion27/show27', { carro });
};

// Renderiza el formulario para crear un nuevo carro
const create = (req, res) => {
    res.render('habitacion27/create27');
};

// Maneja la lógica para almacenar un nuevo carro
const store = (req, res) => {
    const { marca } = req.body || {};
    if (!marca || typeof marca !== 'string' || !marca.trim()) {
        return res.status(422).render('habitacion27/create27', { error: 'Marca es requerida' });
    }

    // Simula el almacenamiento en la base de datos
    const nuevoCarro = {
        id: carros.length ? carros[carros.length - 1].id + 1 : 1,
        marca: marca.trim()
    };
    carros.push(nuevoCarro);

    // Redirige a la lista de carros después de almacenar
    res.redirect('/habitacion27');
};

module.exports = {
    index,
    show,
    create,
    store
};