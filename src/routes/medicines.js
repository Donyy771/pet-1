import Joi from 'joi'
import express from 'express'

const router = express.Router();

export const medicines = [
    {
        id: 1,
        name: 'Paracetamol',
        category: 'Pain Reliever',
        manufacturer: 'Berlin-Chemie',
        dosage: '500mg',
        form: 'Tablet',
        expiryDate: '2026-05-15',
        sideEffects: ['Nausea', 'Allergic reaction'],
        alternatives: [
            {
                id: 1,
                name: 'Panadol',
                manufacturer: 'GlaxoSmithKline',
                dosage: '500mg'
            },
            {
                id: 2,
                name: 'Calpol',
                manufacturer: 'Johnson & Johnson',
                dosage: '500mg'
            }
        ]
    },
    {
        id: 2,
        name: 'Amoxicillin',
        category: 'Antibiotic',
        manufacturer: 'Sandoz',
        dosage: '250mg',
        form: 'Capsule',
        expiryDate: '2025-12-01',
        sideEffects: ['Diarrhea', 'Skin rash'],
        alternatives: [
            {
                id: 1,
                name: 'Augmentin',
                manufacturer: 'GlaxoSmithKline',
                dosage: '250mg'
            }
        ]
    },
    {
        id: 3,
        name: 'Ibuprofen',
        category: 'Anti-inflammatory',
        manufacturer: 'Bayer',
        dosage: '400mg',
        form: 'Tablet',
        expiryDate: '2027-03-10',
        sideEffects: ['Stomach pain', 'Heartburn'],
        alternatives: []
    },
    {
        id: 4,
        name: 'Cetirizine',
        category: 'Antihistamine',
        manufacturer: 'Dr. Reddy’s',
        dosage: '10mg',
        form: 'Tablet',
        expiryDate: '2026-08-22',
        sideEffects: ['Drowsiness', 'Dry mouth'],
        alternatives: [
            {
                id: 1,
                name: 'Zyrtec',
                manufacturer: 'UCB',
                dosage: '10mg'
            }
        ]
    },
    {
        id: 5,
        name: 'Omeprazole',
        category: 'Proton Pump Inhibitor',
        manufacturer: 'Pfizer',
        dosage: '20mg',
        form: 'Capsule',
        expiryDate: '2027-01-30',
        sideEffects: ['Headache', 'Abdominal pain'],
        alternatives: []
    }
];  

router.get('/', (req, res) => {
    res.json(medicines);
});


router.get('/:id', (req, res) => {
    const medicine = medicine.find(m => m.id === parseInt(req.params.id));
    if (medicine) {
        return res.status(404).json({ message: 'The medicine with the given ID was not found.' });
    }
    res.json(medicine);
});

router.post('/', (req, res) => {
    const { error } = validateMedicines(req.body);
    if (error) {
        return res.status(400).json({ message: error.details[0].message });
    }
    const newMedicine = {
        id: medicines.length > 0 ? Math.max(...medicines.map(m => m.id)) + 1 : 1,
        name: req.body.name,
        category: req.body.category,
        manufacturer: req.body.manufacturer,
        dosage: req.body.dosage,
        form: req.body.form,
        expiryDate: req.body.expiryDate,
        sideEffects: req.body.sideEffects ||  [],
        alternatives: req.body.alternatives || []
    };
    medicines.push(newMedicine);
    res.status(201).json(newMedicine);
});

router.delete('/:id', (req, res) => {
    const medicineIndex = medicines.findIndex(m => m.id === parseInt(req.params.id));
    if (medicineIndex === -1) {
        return res.status(404).json({ message: 'The medicine with the given ID was not found.' });
    }
    const deletedMedicine = medicines[medicineIndex];
    medicines.splice(medicineIndex, 1);
    res.json(deletedMedicine);
});

router.put('/:id', (req, res) => {
    const { error } = validateMedicines(req.body);
    if (error) {
        return res.status(400).json({ message: error.details[0].message });
    }
    const medicine = medicines.find(m => m.id === parseInt(req.params.id));
    if (!medicine) {
        return res.status(404).json({ message: 'The medicine with the given ID was not found.' });
    }
    medicine.name = req.body.name;
    medicine.category = req.body.category;
    medicine.manufacturer = req.body.manufacturer;
    medicine.dosage = req.body.dosage;
    medicine.form = req.body.form;
    medicine.expiryDate = req.body.expiryDate;
    medicine.sideEffects = req.body.sideEffects || [];
    medicine.alternatives = req.body.alternatives || [];
    res.json(medicine);
});

const validateMedicines = (medicine) => {
    const medicineSchema = Joi.object({
        name: Joi.string().min(3).max(50).required(),
        category: Joi.string().min(3).max(50).required(),
        manufacturer: Joi.string().min(3).max(50).required(),
        dosage: Joi.string().min(1).max(20).required(),
        form: Joi.string().min(3).max(30).required(),
        expiryDate: Joi.date().greater('now').required(),
        sideEffects: Joi.array().items(Joi.string().min(3).max(100)).required(),
        alternatives: Joi.array().items(
            Joi.object({
                id: Joi.number().integer().min(1).required(),
                name: Joi.string().min(3).max(50).required(),
                manufacturer: Joi.string().min(3).max(50).required(),
                dosage: Joi.string().min(1).max(20).required()
            })
        ).required()
    });

    const { error } = medicinesSchema.validate(medicine);
    return { error };
}

export default router;