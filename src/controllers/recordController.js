const prisma = require('../prismaClient');

exports.createRecord = async (req, res) => {
  try {
    const { amount, type, category, notes, date } = req.body;
    if (!amount || !type || !category) return res.status(400).json({ error: 'Amount, type, and category are required' });

    const record = await prisma.record.create({
      data: {
        amount: parseFloat(amount), 
        type, 
        category, 
        notes, 
        date: date ? new Date(date) : undefined,
        userId: req.user.id
      }
    });
    res.status(201).json(record);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to create record' });
  }
};

exports.getRecords = async (req, res) => {
  try {
    const { type, category, startDate, endDate } = req.query;
    
    const whereClause = {};
    if (type) whereClause.type = type;
    if (category) whereClause.category = category;
    if (startDate || endDate) {
      whereClause.date = {};
      if (startDate) whereClause.date.gte = new Date(startDate);
      if (endDate) whereClause.date.lte = new Date(endDate);
    }

    const records = await prisma.record.findMany({
      where: whereClause,
      orderBy: { date: 'desc' }
    });
    res.json(records);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch records' });
  }
};

exports.deleteRecord = async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.record.delete({ where: { id: parseInt(id) } });
    res.json({ message: 'Record deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to delete record' });
  }
};