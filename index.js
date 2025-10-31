const fs = require("fs");
const http = require("http");
const path = require("path");
const url = require("url");

// const replaceTemplate = (temp, product) => {
//   let output = temp.replace("/%PRODUCTNAME%}/g", product.productName);
//   output = output.replace("/%IMAGE%}/g", product.image);
//   output = output.replace("/%PRICE%}/g", product.price);
//   output = output.replace("/%FROM%}/g", product.from);
//   output = output.replace("/%NUTRIENTS%}/g", product.nutrients);
//   output = output.replace("/%QUANTITY%}/g", product.quantity);
//   output = output.replace("/%ID%}/g", product.id);
//   output = output.replace("/%DESCRIPTION%}/g", product.description);

//   if (!product.organic)
//     output = output.replace(/{%NOT_ORGANIC%}/g, "not-organic");
//   return output;
// };

const data = fs.readFileSync("./dev-data/data.json", "utf-8");
const dataObj = JSON.parse(data);

const tempOverview = fs.readFileSync(
  "./templates/template-overview.html",
  "utf-8"
);
const tempCard = fs.readFileSync("./templates/template-card.html", "utf-8");
const tempProduct = fs.readFileSync(
  "./templates/template-product.html",
  "utf-8"
);

const server = http.createServer((req, res) => {
  const { query, pathname: pathName } = url.parse(req.url, true);

  if (pathName === "/" || pathName === "/overview") {
    res.writeHead(200, { "Content-type": "text/html" });

    const cardsHtml = dataObj
      .map((product) => {
        let card = tempCard
          .replace(/{%PRODUCTNAME%}/g, product.productName)
          .replace(/{%IMAGE%}/g, product.image)
          .replace(/{%PRICE%}/g, product.price)
          .replace(/{%FROM%}/g, product.from)
          .replace(/{%NUTRIENTS%}/g, product.nutrients)
          .replace(/{%QUANTITY%}/g, product.quantity)
          .replace(/{%ID%}/g, product.id)
          .replace(/{%DESCRIPTION%}/g, product.description);

        if (!product.organic) {
          card = card.replace(/{%NOT_ORGANIC%}/g, "not-organic");
        }

        return card;
      })
      .join("");

    const output = tempOverview.replace("{%PRODUCT_CARDS%}", cardsHtml);

    res.end(output);
  } else if (pathName === "/product") {
    res.writeHead(200, { "Content-type": "text/html" });

    const product = dataObj[query.id];

    let output = tempProduct
      .replace(/{%PRODUCTNAME%}/g, product.productName)
      .replace(/{%IMAGE%}/g, product.image)
      .replace(/{%PRICE%}/g, product.price)
      .replace(/{%FROM%}/g, product.from)
      .replace(/{%NUTRIENTS%}/g, product.nutrients)
      .replace(/{%QUANTITY%}/g, product.quantity)
      .replace(/{%ID%}/g, product.id)
      .replace(/{%DESCRIPTION%}/g, product.description);

    if (!product.organic) {
      output = output.replace(/{%NOT_ORGANIC%}/g, "not-organic");
    }

    res.end(output);
  } else if (pathName === "/api") {
    res.writeHead(200, { "Content-type": "application/json" });
    res.end(data);
  } else {
    res.writeHead(404, { "Content-type": "text/html" });
    res.end("<h1>Not found</h1>");
  }
});

server.listen(8000, "127.0.0.1", () => {
  console.log("LISTENING ON PORT 8000");
});
