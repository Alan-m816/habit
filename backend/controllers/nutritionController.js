// import fetch from "node-fetch";
// import { PrismaClient } from "@prisma/client";

// const prisma = new PrismaClient();

// export const recognizeFood = async (req, res) => {
//   try {
//     if (!req.file) return res.status(400).json({ error: "No image uploaded" });

//     // 1. Call Clarifai for food detection
//     const clarifaiRes = await fetch("https://api.clarifai.com/v2/models/food-item-v1/outputs", {
//       method: "POST",
//       headers: {
//         Authorization: `Key ${process.env.CLARIFAI_API_KEY}`,
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({
//         inputs: [{ data: { image: { base64: req.file.buffer.toString("base64") } } }],
//       }),
//     });

//     const clarifaiData = await clarifaiRes.json();
//     const concepts = clarifaiData.outputs[0].data.concepts;
//     const topFood = concepts[0].name;

//     // 2. Call Nutritionix for nutrition data
//     const nutritionixRes = await fetch("https://trackapi.nutritionix.com/v2/natural/nutrients", {
//       method: "POST",
//       headers: {
//         "x-app-id": process.env.NUTRITIONIX_APP_ID,
//         "x-app-key": process.env.NUTRITIONIX_API_KEY,
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({ query: topFood }),
//     });

//     const nutriData = await nutritionixRes.json();
//     const item = nutriData.foods[0];

//     const result = {
//       item: item.food_name,
//       calories: item.nf_calories,
//       protein: item.nf_protein,
//       fat: item.nf_total_fat,
//       carbs: item.nf_total_carbohydrate,
//     };

//     res.json(result);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: "Recognition failed" });
//   }
// };

// export const saveLog = async (req, res) => {
//   try {
//     const { userId, item, calories, protein, fat, carbs } = req.body;
//     const log = await prisma.nutritionLog.create({
//       data: { userId, item, calories, protein, fat, carbs },
//     });
//     res.json(log);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: "Save failed" });
//   }
// };

// export const deleteLog = async (req, res) => {
//     try {
//       const { id } = req.params;
  
//       const deletedLog = await prisma.nutritionLog.delete({
//         where: { id: parseInt(id) },
//       });
  
//       res.json({ message: "Log deleted successfully", deletedLog });
//     } catch (err) {
//       console.error(err);
//       res.status(500).json({ error: "Delete failed" });
//     }
//   };
  
