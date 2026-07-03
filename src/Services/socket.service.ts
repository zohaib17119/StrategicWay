import { io, Socket } from "socket.io-client";
import cookies from "src/utils/cookies";

class SocketService {
  private socket: Socket | null = null;

  connect() {
    if (this.socket) {
      if (!this.socket.connected) {
        this.socket.connect();
      }
      return this.socket;
    }

    console.log("🔵 Connecting to socket...");
    const storedToken = cookies.get("accessToken");
    this.socket = io(import.meta.env.VITE_SOCKET_SERVER_BASEURL, {
      auth: { token: storedToken },
      transports: ["websocket"],
      autoConnect: true,
    });
    this.socket.on("connect", () => console.log("🟢 Connected to socket"));
    this.socket.on("disconnect", () => console.log("🔴 Disconnected"));
    return this.socket;
  }

  emit(event: string, payload?: any) {
    this.socket?.emit(event, payload);
  }

  on(event: string, callback: (data: any) => void) {
    this.socket?.on(event, callback);
  }

  off(event: string, callback?: (data: any) => void) {
    if (callback) {
      this.socket?.off(event, callback);
    } else {
      this.socket?.off(event);
    }
  }

  disconnect() {
    this.socket?.disconnect();
  }

  isConnected() {
    return !!this.socket?.connected;
  }
}

export default new SocketService();
