const Contact = require('../models/Contact');
const Appointment = require('../models/Appointment');

const sampleContacts = [
  {
    name: 'Rajesh Kumar Sharma',
    email: 'rajesh.sharma@gmail.com',
    phone: '+91 98765 43210',
    message: 'I am facing a property dispute with my neighbor regarding boundary lines. The dispute has been ongoing for 6 months and we need legal intervention to resolve this matter amicably or through court proceedings.',
    practiceArea: 'Property Law',
    status: 'new'
  },
  {
    name: 'Priya Verma',
    email: 'priya.verma@yahoo.com',
    phone: '+91 98765 12345',
    message: 'I need assistance with filing for divorce and understanding my rights regarding child custody. My husband and I have been separated for 2 years and I want to initiate the legal process.',
    practiceArea: 'Family Law',
    status: 'in-progress',
    notes: 'Initial consultation scheduled for next week'
  },
  {
    name: 'Amit Patel',
    email: 'amit.patel@outlook.com',
    phone: '+91 91234 56789',
    message: 'My company is looking to incorporate and we need legal advice on company registration, compliance requirements, and drafting partnership agreements. We are a startup with 3 founders.',
    practiceArea: 'Corporate Law',
    status: 'contacted',
    notes: 'Sent incorporation documents, awaiting signed copies'
  },
  {
    name: 'Sunita Devi',
    email: 'sunita.devi@gmail.com',
    phone: '+91 98123 45678',
    message: 'I was wrongly accused in a criminal case and need immediate legal representation. The FIR was filed yesterday and I need a lawyer to help me understand the charges and defend my case.',
    practiceArea: 'Criminal Law',
    status: 'new'
  },
  {
    name: 'Vikram Singh',
    email: 'vikram.singh@hotmail.com',
    phone: '+91 97654 32109',
    message: 'I purchased a defective product from an online retailer and the company is refusing to provide a refund. I want to file a consumer complaint under the Consumer Protection Act.',
    practiceArea: 'Consumer Protection',
    status: 'closed',
    notes: 'Resolved through mediation, client received full refund'
  }
];

const sampleAppointments = [
  {
    name: 'Neha Gupta',
    email: 'neha.gupta@gmail.com',
    phone: '+91 99887 76655',
    date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
    time: '10:30 AM',
    practiceArea: 'Family Law',
    notes: 'First consultation regarding matrimonial dispute',
    status: 'confirmed'
  },
  {
    name: 'Rohan Malhotra',
    email: 'rohan.malhotra@gmail.com',
    phone: '+91 98765 11223',
    date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
    time: '02:00 PM',
    practiceArea: 'Property Law',
    notes: 'Document review for property purchase',
    status: 'pending'
  }
];

const seedDatabase = async () => {
  try {
    await Contact.deleteMany({});
    await Appointment.deleteMany({});

    const createdContacts = await Contact.create(sampleContacts);
    const createdAppointments = await Appointment.create(sampleAppointments);

    return {
      success: true,
      message: 'Database seeded successfully',
      contacts: {
        count: createdContacts.length,
        data: createdContacts.map(c => ({
          id: c._id,
          name: c.name,
          email: c.email,
          practiceArea: c.practiceArea,
          status: c.status
        }))
      },
      appointments: {
        count: createdAppointments.length,
        data: createdAppointments.map(a => ({
          id: a._id,
          name: a.name,
          date: a.formattedDate,
          time: a.time,
          practiceArea: a.practiceArea,
          status: a.status
        }))
      }
    };
  } catch (error) {
    throw new Error(`Seeding failed: ${error.message}`);
  }
};

module.exports = seedDatabase;
