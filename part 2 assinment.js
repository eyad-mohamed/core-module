import http from "http";
import fs from "fs";

const USERS_FILE = "./users.json";

const readUsers = () => {
    const fileData = fs.readFileSync(USERS_FILE, "utf-8");
    return JSON.parse(fileData);
};

const writeUsers = (users) => {
    fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
};

const server = http.createServer((req, res) => {
    let data = "";
    const url = req.url;
    const method = req.method;

    res.setHeader("Content-Type", "application/json");

    const write = (msg) => {
        res.write(JSON.stringify(msg));
        res.end();
    };

    // 1) POST /user -> Add a new user
    if (url === "/user" && method === "POST") {
        req.on("data", (chunk) => {
            data += chunk;
        });

        req.on("end", () => {
            const body = JSON.parse(data);
            const users = readUsers();

            const exists = users.findIndex((user) => user.email === body.email);
            if (exists !== -1) {
                return write({ message: "Email already exists." });
            }

            const newId = users.length > 0 ? users[users.length - 1].id + 1 : 1;

            const newUser = {
                id: newId,
                name: body.name,
                age: body.age,
                email: body.email
            };

            users.push(newUser);
            writeUsers(users);

            write({ message: "User added successfully." });
        });
    }

    // 2) PATCH /user/:id -> Update user by ID from URL
    else if (url.startsWith("/user/") && method === "PATCH") {
        const id = Number(url.split("/")[2]);

        req.on("data", (chunk) => {
            data += chunk;
        });

        req.on("end", () => {
            const body = JSON.parse(data);
            const users = readUsers();

            const userIndex = users.findIndex((user) => user.id === id);
            if (userIndex === -1) {
                return write({ message: "User ID not found." });
            }

            if (body.name !== undefined) users[userIndex].name = body.name;
            if (body.age !== undefined) users[userIndex].age = body.age;
            if (body.email !== undefined) users[userIndex].email = body.email;

            writeUsers(users);

            if (body.age !== undefined && body.name === undefined && body.email === undefined) {
                write({ message: "User age updated successfully." });
            } else {
                write({ message: "User updated successfully." });
            }
        });
    }

    // 3) DELETE /user/:id -> Delete user by ID from URL
    else if (url.startsWith("/user/") && method === "DELETE") {
        const id = Number(url.split("/")[2]);
        const users = readUsers();

        const userIndex = users.findIndex((user) => user.id === id);
        if (userIndex === -1) {
            return write({ message: "User ID not found." });
        }

        const updatedUsers = users.filter((user) => user.id !== id);
        writeUsers(updatedUsers);

        write({ message: "User deleted successfully." });
    }

    // 4) GET /user -> Get all users
    else if (url === "/user" && method === "GET") {
        const users = readUsers();
        write(users);
    }

    // 5) GET /user/:id -> Get single user by ID
    else if (url.startsWith("/user/") && method === "GET") {
        const id = Number(url.split("/")[2]);
        const users = readUsers();

        const user = users.find((user) => user.id === id);
        if (!user) {
            return write({ message: "User not found." });
        }

        write(user);
    }

    else {
        write({ message: "URL not found" });
    }
});

server.listen(3000, () => {
    console.log("Server is running on port 3000");
});