import { Request, Response } from "express";
import CRUDService from "../services/CRUDService";

/**
 * Render homepage with all users data
 */
async function getHomePage(
  req: Request,
  res: Response
): Promise<Response | void> {
  try {
    const data = await CRUDService.getAllUser();
    return res.render("homepage.ejs", {
      data: JSON.stringify(data),
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send("Server error");
  }
}

/**
 * Render about page
 */
function getAboutPage(req: Request, res: Response): Response | void {
  return res.render("test/about.ejs");
}

/**
 * Render CRUD form page
 */
function getCRUD(req: Request, res: Response): Response | void {
  return res.render("crud.ejs");
}

/**
 * Get all users and render in list view
 */
async function getFindAllCrud(
  req: Request,
  res: Response
): Promise<Response | void> {
  const data = await CRUDService.getAllUser();
  console.log(data);
  return res.render("users/findAllUser.ejs", { datalist: data });
}

/**
 * Create new user from form data
 */
async function postCRUD(req: Request, res: Response): Promise<Response> {
  const message = await CRUDService.createNewUser(req.body);
  console.log(message);
  return res.send("Post crud to server");
}

/**
 * Get user by ID and render edit form
 */
async function getEditCRUD(
  req: Request,
  res: Response
): Promise<Response | void> {
  const userId = req.query.id as string;

  if (userId) {
    const userData = await CRUDService.getUserInfoById(userId);
    return res.render("users/updateUser.ejs", { data: userData });
  }

  return res.send("không lấy được id");
}

/**
 * Update user and render updated list
 */
async function putCRUD(req: Request, res: Response): Promise<Response | void> {
  const data = req.body;
  const data1 = await CRUDService.updateUser(data);
  return res.render("users/findAllUser.ejs", { datalist: data1 });
}

/**
 * Delete user by ID
 */
async function deleteCRUD(req: Request, res: Response): Promise<Response> {
  const id = req.query.id as string;

  if (id) {
    await CRUDService.deleteUserById(id);
    return res.send("Deleted!!!!!!!!!!!!!");
  }

  return res.send("Not find user");
}

export {
  getHomePage,
  getAboutPage,
  getCRUD,
  postCRUD,
  getFindAllCrud,
  getEditCRUD,
  putCRUD,
  deleteCRUD,
};
