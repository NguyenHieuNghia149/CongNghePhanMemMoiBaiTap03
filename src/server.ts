import express from "express";
import bodyParser from "body-parser";
const configViewEngine = require("./config/viewEngine");
import initWebRoutes from "./route/web";
const connectDB = require("./config/configdb");

require("dotenv").config();

let app = express();

// config app
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
configViewEngine(app);
initWebRoutes(app);
connectDB();

let port = process.env.PORT || 5000;
// chạy server
app.listen(port, () => {
  // callback
  console.log("Backend Nodejs is runing on the port : " + port);
});
