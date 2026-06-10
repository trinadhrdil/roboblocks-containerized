import { io, Socket } from "socket.io-client";

class SocketProvider {
  private socket!: Socket;

  connect() {
    this.socket = io(
      process.env.NEXT_PUBLIC_SOCKET_URL!
    );
  }

  disconnect() {
    this.socket.disconnect();
  }

  send(event: string, data: any) {
    this.socket.emit(event, data);
  }

  on(
    event: string,
    callback: (data: any) => void
  ) {
    this.socket.on(event, callback);
  }
}

export default SocketProvider;