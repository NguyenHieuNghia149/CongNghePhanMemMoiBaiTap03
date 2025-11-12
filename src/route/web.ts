import { Application } from "express";
import { Request, Response } from "express";
const express = require("express");
const homeController = require("../controllers/homeController");

let router = express.Router(); // khởi tạo Route

function initWebRoutes(app: Application): void {
  // cách 1: demo
  router.get("/", (req: Request, res: Response): Response => {
    console.log("Nguyễn Hiếu Nghĩa");
    return res.send("Nguyễn Hiếu Nghĩa");
  });

  // cách 2: gọi hàm trong controller
  router.get("/home", homeController.getHomePage); // url cho trang chủ
  router.get("/about", homeController.getAboutPage); // url cho trang about
  router.get("/crud", homeController.getCRUD); // url get crud
  router.post("/post-crud", homeController.postCRUD); // url post crud
  router.get("/get-crud", homeController.getFindAllCrud); // url lấy findAll
  router.get("/edit-crud", homeController.getEditCRUD); // url get editcrud
  router.post("/put-crud", homeController.putCRUD); // url put crud (form POST)
  router.get("/delete-crud", homeController.deleteCRUD); // url get delete crud

  app.use("/", router); // url mặc định
}
export default initWebRoutes;
