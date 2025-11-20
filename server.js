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

    // Calling
    socket.on("call-user", (data) => {
        console.log("Calling:", data);
        io.to(data.to).emit("incoming-call", {
            from: data.from
        });
    });

    socket.on("accept-call", (data) => {
        console.log("Call accepted:", data);
        io.to(data.to).emit("call-accepted", {
            from: data.from
        });
    });

    // WebRTC Offer
    socket.on("webrtc-offer", (data) => {
        console.log("WEBRTC OFFER:", data);
        io.to(data.to).emit("webrtc-offer", data);
    });

    // WebRTC Answer
    socket.on("webrtc-answer", (data) => {
        console.log("WEBRTC ANSWER:", data);
        io.to(data.to).emit("webrtc-answer", data);
    });

    // ⭐ 3-QADAM: ICE
    socket.on("webrtc-ice-candidate", (data) => {
        console.log("ICE CANDIDATE:", data);
        io.to(data.to).emit("webrtc-ice-candidate", data);
    });

    socket.on("disconnect", () => {
        console.log("Client disconnected:", socket.id);
    });
});

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
