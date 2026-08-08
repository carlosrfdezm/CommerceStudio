const { Client } = require("pg");

const client = new Client({
  host: "172.18.0.2",   // ← la IP que devuelva el comando
  port: 5432,
  user: "commercestudio",
  password: "commercestudio",
  database: "commercestudio",
});

(async () => {
  try {
    await client.connect();
    console.log("✅ Conectado");
    console.log(await client.query("SELECT current_user"));
    await client.end();
  } catch (e) {
    console.error(e);
  }
})();