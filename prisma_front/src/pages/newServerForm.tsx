export function NewServerForm() {
  async function AddItem(ip:string, mac:string, ram:number, ssd:number, nickname?:string) {
    const res = await fetch(`http://localhost:3000/servers/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ip: ip,
        mac: mac,
        ram: ram,
        ssd: ssd,
        nickname: nickname,
      }),
    });
  }

  return (
  <form>
    <label>ip</label>
    <input type="text" required></input>
    <label>mac</label>
    <input type="text" required></input>
    <label>ram</label>
    <input type="number" required></input>
    <label>ssd</label>
    <input type="number" required></input>
    <label>nickname</label>
    <input type="text"></input>
    <button type="submit" onClick={() => AddItem()}></button>
  </form>);
}
