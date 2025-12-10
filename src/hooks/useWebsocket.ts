import { useEffect } from "react";
import { ws } from "../api/websocket";

export function useWebsocket(onMessage: (m: any) => void) {
  useEffect(() => {
    ws.subscribe(onMessage);
    // no cleanup needed for FakeWebSocket, but could add unsubscribe if implemented
  }, []);
}
