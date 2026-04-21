const { PrismaClient } = require('@prisma/client'); // PR trigger comment

// Singleton pattern to prevent connection exhaustion
const prisma = new PrismaClient();

module.exports = prisma;
