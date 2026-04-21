const { PrismaClient } = require('@prisma/client');

// Singleton pattern to prevent connection exhaustion
const prisma = new PrismaClient();

module.exports = prisma;
