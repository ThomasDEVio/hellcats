import formidable from "formidable";
import fs from "fs";
const { join } = require('path');

export const config = {
  api: {
    bodyParser: false,
  },
};

const post = async (req, res) => {
  const form = new formidable.IncomingForm();
  form.parse(req, async function (err, fields, files) {
    await saveFile(files.file);
  });

  return res.status(201).json("Finished");
};

const saveFile = async (file) => {
  let filePath = join(process.env.marketplace_live_folder,file.originalFilename);
  try {
    const data = fs.readFileSync(file.filepath);
    fs.writeFileSync(filePath, data);
  } catch (error) {
    console.log("error on file");
    console.log(error)
  }
  return true;
};

export default (req, res) => {
  req.method === "POST"
    ? post(req, res)
    : req.method === "PUT"
    ? console.log("PUT")
    : req.method === "DELETE"
    ? console.log("DELETE")
    : req.method === "GET"
    ? console.log("GET")
    : res.status(404).send("");
};
