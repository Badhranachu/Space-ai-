const { ApolloServer } = require('apollo-server');
const typeDefs = require('./schema');
const resolvers = require('./resolvers');
const { connectToDb, getDb } = require('./db');
const { ObjectId } = require('mongodb');

// Seed initial data
async function seedData() {
  const db = getDb();
  const employeesCollection = db.collection('employees');
  const departmentsCollection = db.collection('departments');

  // Check if data already exists to prevent duplication
  const existingEmployeeCount = await employeesCollection.countDocuments();
  if (existingEmployeeCount > 0) {
    console.log('Database already seeded.');
    return;
  }

  const departments = [
    { _id: new ObjectId(), name: 'Engineering', floor: 2 },
    { _id: new ObjectId(), name: 'Marketing', floor: 3 },
    { _id: new ObjectId(), name: 'Sales', floor: 1 },
  ];
  await departmentsCollection.insertMany(departments);

  const employees = [
    { name: 'Alice', position: 'Software Engineer', department: { id: departments[0]._id, name: 'Engineering', floor: 2 }, salary: 80000 },
    { name: 'Bob', position: 'Product Manager', department: { id: departments[1]._id, name: 'Marketing', floor: 3 }, salary: 95000 },
    { name: 'Charlie', position: 'Sales Representative', department: { id: departments[2]._id, name: 'Sales', floor: 1 }, salary: 60000 },
    { name: 'David', position: 'QA Tester', department: { id: departments[0]._id, name: 'Engineering', floor: 2 }, salary: 75000 },
    { name: 'Eve', position: 'Marketing Analyst', department: { id: departments[1]._id, name: 'Marketing', floor: 3 }, salary: 70000 },
  ];
  await employeesCollection.insertMany(employees);

  console.log('Database seeded with initial data.');
}

const server = new ApolloServer({ typeDefs, resolvers });

connectToDb().then(() => {
  seedData();
  server.listen({ port: 4000 }).then(({ url }) => {
    console.log(`🚀 Server ready at ${url}`);
  });
});