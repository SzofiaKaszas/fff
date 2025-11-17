export function NewServerForm() {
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
  </form>);
}
