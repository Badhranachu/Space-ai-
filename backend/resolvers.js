const { getDb } = require('./db');
const { ObjectId } = require('mongodb');

const resolvers = {
  Query: {
    getAllEmployees: async () => {
      const db = getDb();
      return await db.collection('employees').find().toArray();
    },
    getEmployeeDetails: async (_, { id }) => {
      const db = getDb();
      if (!ObjectId.isValid(id)) {
        throw new Error('Invalid Employee ID');
      }
      return await db.collection('employees').findOne({ _id: new ObjectId(id) });
    },
    getEmployeesByDepartment: async (_, { department }) => {
      const db = getDb();
      return await db.collection('employees').find({ 'department.name': department }).toArray();
    },
  },
  Mutation: {
    addEmployee: async (_, { name, position, department, salary }) => {
      const db = getDb();

      // Find or create department (simplified for this task)
      let departmentDoc = await db.collection('departments').findOne({ name: department });
      if (!departmentDoc) {
        departmentDoc = {
          _id: new ObjectId(),
          name: department,
          floor: 1, // Default floor for new departments
        };
        await db.collection('departments').insertOne(departmentDoc);
      }

      const newEmployee = {
        name,
        position,
        department: { id: departmentDoc._id, name: departmentDoc.name, floor: departmentDoc.floor },
        salary,
      };

      const result = await db.collection('employees').insertOne(newEmployee);
      newEmployee.id = result.insertedId;
      return newEmployee;
    },
  },
  Employee: {
    id: (obj) => obj._id.toString(),
    department: async (obj) => {
      const db = getDb();
      const dept = await db.collection('departments').findOne({ _id: new ObjectId(obj.department.id) });
      return { ...dept, id: dept._id.toString() };
    },
  },
};

module.exports = resolvers;