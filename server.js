const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: "*"
    }
});

const PORT = process.env.PORT || 3000;

// Test route
app.get("/", (req, res) => {
    res.send("VoIP Server Online 🚀");
});

// Socket.io connection
io.on("connection", (socket) => {
    console.log("Client connected:", socket.id);

    // User A → User B: qo‘ng‘iroq yuborish
    socket.on("call-user", (data) => {
        console.log("Calling:", data);
        io.to(data.to).emit("incoming-call", {
            from: data.from
        });
    });

    // User B → User A: qo‘ng‘iroqni qabul qilish
    socket.on("accept-call", (data) => {
        console.log("Call accepted:", data);
        io.to(data.to).emit("call-accepted", {
            from: data.from
        });
    });

    // ⭐ YANGI: WebRTC offer forwarding
    socket.on("webrtc-offer", (data) => {
        console.log("WEBRTC OFFER:", data);
        io.to(data.to).emit("webrtc-offer", data);
    });

    // Disconnect
    socket.on("disconnect", () => {
        console.log("Client disconnected:", socket.id);
    });
});

// Start server
server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
