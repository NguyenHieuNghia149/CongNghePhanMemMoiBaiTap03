import { Application } from "express";

const path = require("path");

function configViewEngine(app: Application): void {
  app.set("view engine", "ejs");
  app.set("views", "./src/views");
  app.use(require("express").static("./src/public"));
}

module.exports = configViewEngine;
