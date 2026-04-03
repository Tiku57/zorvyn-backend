const prisma = require('../prismaClient');

exports.getSummary = async (req, res) => {
  try {
    const aggregations = await prisma.record.groupBy({
      by: ['type'],
      _sum: { amount: true },
    });

    let totalIncome = 0;
    let totalExpense = 0;

    aggregations.forEach(group => {
      if (group.type === 'INCOME') totalIncome = group._sum.amount || 0;
      if (group.type === 'EXPENSE') totalExpense = group._sum.amount || 0;
    });

    const categoryTotals = await prisma.record.groupBy({
      by: ['category', 'type'],
      _sum: { amount: true },
    });

    res.json({
      summary: {
        totalIncome,
        totalExpense,
        netBalance: totalIncome - totalExpense,
      },
      categoryBreakdown: categoryTotals
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to generate dashboard summary' });
  }
};