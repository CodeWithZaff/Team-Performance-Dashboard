type Callback = (msg: any) => void;

class FakeWebSocket {
  listeners: Callback[] = [];
  intervalId: any = null;

  subscribe(cb: Callback) {
    this.listeners.push(cb);
  }

  start() {
    if (this.intervalId) return;
    // Push updates every 7s (server->client)
    this.intervalId = setInterval(() => {
      // pick random id and small revenue bump
      const update = {
        id: Math.ceil(Math.random() * 5),
        revenueBoost: Math.floor(Math.random() * 8000), // 0..7999
        todayBoost: Math.random() < 0.3 ? 1 : 0,
      };
      this.listeners.forEach((cb) => cb(update));
    }, 7000);
  }

  stop() {
    if (this.intervalId) clearInterval(this.intervalId);
    this.intervalId = null;
  }
}

export const ws = new FakeWebSocket();
