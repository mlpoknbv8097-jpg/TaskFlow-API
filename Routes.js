import express from "express";
import DBSchema from "./DBSchema.js";

const Router = express.Router();

Router.get("/Tesks", async (request, response) => {
  try {
    const Tesks = await DBSchema.find();
    response.status(200).json(Tesks); // ✅ fixed: was 404
  } catch (err) {
    response.status(500).json({ error: err.message });
  }
});

Router.post("/Tesks", async (request, response) => {
  try {
    const Task = new DBSchema(request.body);
    const SaveTask = await Task.save();
    response.status(200).json({ message: "Added Successfuly !", SaveTask });
  } catch (err) {
    response.status(400).json({ message: err.message });
  }
});

Router.put("/Tesks/:id", async (request, response) => {
  try {
    const { id } = request.params;
    const DataToupdata = request.body;
    const Task = await DBSchema.findOneAndUpdate(id, DataToupdata, {
      new: true,
    });
    response.status(204).json({ message: "Deleted Successfully!", Task });
  } catch (err) {
    response.status(400).json({ message: err.message });
  }
});

Router.delete("/Tesks/:id", async (request, response) => {
  try {
    const { id } = request.params;
    const DataToupdata = request.body;
    await DBSchema.findByIdAndDelete(id);
    response.status(204).json({ message: "!", Task });
  } catch (err) {
    response.status(400).json({ message: err.message });
  }
});

export default Router;
