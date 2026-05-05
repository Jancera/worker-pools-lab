const autocannon = require("autocannon");
const { stdout } = require("node:process");

const cannons = [
  {
    url: "http://localhost:3000/",
    amount: 20000,
  },
  {
    url: "http://localhost:3000/blocking/35",
    amount: 30,
  },
];

cannons.forEach(({ url, amount }) => {
  autocannon(
    {
      url,
      connections: 10,
      amount,
    },
    (err, result) => {
      console.log("\n\n");
      console.log(`Results for ${url}`);
      stdout.write(autocannon.printResult(result));
    },
  );
});
