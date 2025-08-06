const express = require('express')
const app = express()
const port = 3000
const { MongoClient } = require('mongodb');
const { ObjectId } = require('mongodb');
//const Users = require('./data/users.js')
app.use(express.json());
const uri = "mongodb+srv://expressUser:pw123456@cluster0.vrqksry.mongodb.net/expresscrud?retryWrites=true&w=majority";


app.get('/' , (req,res) => {
    res.send('Hello World!')
})

const client = new MongoClient(uri); // No options needed

async function connectDB() {
  try {
    await client.connect();
    console.log("✅ Connected to MongoDB Atlas");

    const db = client.db("expresscrud");
    const usersCollection = db.collection("users");

    // Example: Insert a test user
    // await usersCollection.insertOne({
    //   firstName: "Test",
    //   lastName: "User",
    //   email: "test@example.com",
    //   role: "Admin"
    // });

  } catch (err) {
    console.error("❌ MongoDB connection failed:", err);
  }
}

connectDB();




//get all users 
app.get('/api/users', async (req, res) => {
    try {
        const db = client.db('expresscrud'); // or your actual DB name
        const users = db.collection('users');
        const allUsers = await users.find().toArray();
        res.status(200).json(allUsers);
    } catch (err) {
        res.status(500).json({ message: 'Error fetching users' });
    }
});




// Create a new user
app.post('/api/user/create', async (req, res) => {
  const { firstName, lastName, email, role } = req.body;

  if (!firstName || !lastName || !email || !role) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  try {
    const db = client.db("expresscrud");
    const usersCollection = db.collection("users");

    const newUser = { firstName, lastName, email, role };
    const result = await usersCollection.insertOne(newUser);

    res.status(201).json({ message: "User created", userId: result.insertedId });
  } catch (error) {
    console.error("Error creating user:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});


// Get a single user by ID
app.get('/api/user/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const db = client.db("expresscrud");
    const usersCollection = db.collection("users");

    const user = await usersCollection.findOne({ _id: new ObjectId(id) });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json(user);
  } catch (error) {
    console.error("Error fetching user:", error);
    res.status(500).json({ message: "Invalid ID format or internal server error" });
  }
});



// Update a user by ID
app.post('/api/user/update', async (req, res) => {
  const { id, firstName, lastName, email, role } = req.body;

  if (!id || !firstName || !lastName || !email || !role) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  try {
    const db = client.db("expresscrud");
    const usersCollection = db.collection("users");

    const result = await usersCollection.updateOne(
      { _id: new ObjectId(id) },
      { $set: { firstName, lastName, email, role } }
    );

    if (result.modifiedCount === 0) {
      return res.status(404).json({ message: "User not found or no changes made" });
    }

    res.status(200).json({ message: "User updated successfully" });
  } catch (error) {
    console.error("Error updating user:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});


app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

//Delete a user
app.delete('/api/user/delete', async (req, res) => {
  const { id } = req.body;

  if (!id) {
    return res.status(400).json({ message: "User ID is required" });
  }

  try {
    const db = client.db('expresscrud');
    const users = db.collection('users');

    const result = await users.deleteOne({ _id: new ObjectId(id) });

    if (result.deletedCount === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    console.error("Error deleting user:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

























// MongoClient.connect(uri, { useUnifiedTopology: true })
//   .then(client => {
//     console.log('✅ Connected to MongoDB Atlas');
//     const db = client.db('expresscrud'); // Choose your DB name
//     const users = db.collection('users'); // This will be your collection

//     // Create User
//     app.post('/api/user/create', async (req, res) => {
//       const { firstName, lastName, email, role } = req.body;

//       if (!firstName || !lastName || !email || !role) {
//         return res.status(400).json({ message: 'Missing required fields' });
//       }

//       try {
//         const result = await users.insertOne({ firstName, lastName, email, role });
//         res.status(201).json({ message: 'User created', userId: result.insertedId });
//       } catch (err) {
//         res.status(500).json({ message: 'Failed to create user', error: err.message });
//       }
//     });

//     app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
//   })
//   .catch(err => {
//     console.error('❌ MongoDB Connection Error:', err);
//   });

// app.listen(port , () => {
//     console.log(`Crud app listening on port ${port}`)
// })

// app.get('/api/user/list' , (req, res) => {
//     res.json(Users)
// })

// app.get('/api/user/:id' , (req , res) => {
//     const userId = parseInt(req.params.id)
//     const user = Users.find(u=>u.id===userId) 

//     if(user) {
//         res.json(user)
//     }
//     else{
//         res.status(404).json({message : "User not found "})
//     }
// })

// app.post('/api/user/create' , (req , res) => {
//     const {firstName , lastName ,email , role } = req.body

//     if(!firstName || !lastName || !email || !role)
//     {
//         return res.status(400).json({message : "Missing Required Fields "})
//     }

//     const newId =  Users.length > 0 ? Math.max(...Users.map(u => u.id)) + 1 : 1;

//     const newUser  = {
//         id : newId,
//         firstName,
//         lastName,
//         email,
//         role
//     }

//     Users.push(newUser)
//     res.status(201).json({message : "User created Successfully", user: newUser})
// })

// app.post('/api/user/update', (req, res) => {
//   const { id, firstName, lastName, email, role } = req.body;

//   if (!id || !firstName || !lastName || !email || !role) {
//     return res.status(400).json({ message: "Missing required fields" });
//   }

//   const userIndex = Users.findIndex(u => u.id === parseInt(id));

//   if (userIndex === -1) {
//     return res.status(404).json({ message: "User not found" });
//   }

//   Users[userIndex] = {
//     id: parseInt(id),
//     firstName,
//     lastName,
//     email,
//     role
//   };

//   res.status(200).json({ message: "User updated successfully", user: Users[userIndex] });
// });

// app.delete('/api/user/:id', (req, res) => {
//   const userId = parseInt(req.params.id);

//   const userIndex = Users.findIndex(u => u.id === userId);

//   if (userIndex === -1) {
//     return res.status(404).json({ message: "User not found" });
//   }

//   Users.splice(userIndex, 1);

//   res.status(200).json({ message: "User deleted successfully" });
// });


