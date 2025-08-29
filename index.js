const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// ---- Your details ----
const FULL_NAME = "juturu_vishnu_nikitha";
const DOB_DDMMYYYY = "26042005";
const EMAIL = "nikitha.22bce8175@vitapstudent.ac.in";
const ROLL_NUMBER = "22BCE8175";
// -----------------------

// Helpers
function isIntegerString(s) {
  return typeof s === "string" && /^-?\d+$/.test(s.trim());
}
function isAlphabeticString(s) {
  return typeof s === "string" && /^[A-Za-z]+$/.test(s);
}

function processData(inputArr = []) {
  const even_numbers = [], odd_numbers = [], alphabetsTokensUpper = [], special_characters = [];
  let sum = 0;

  for (const item of inputArr) {
    if (isIntegerString(item)) {
      const n = parseInt(item, 10);
      (n % 2 === 0 ? even_numbers : odd_numbers).push(item.toString());
      sum += n;
    } else if (isAlphabeticString(item)) {
      alphabetsTokensUpper.push(item.toUpperCase());
    } else {
      special_characters.push(item);
    }
  }

  const chars = alphabetsTokensUpper.join("").split("").reverse();
  const concat_string = chars.map((ch, i) => (i % 2 === 0 ? ch.toUpperCase() : ch.toLowerCase())).join("");

  return {
    is_success: true,
    user_id: `${FULL_NAME}_${DOB_DDMMYYYY}`,
    email: EMAIL,
    roll_number: ROLL_NUMBER,
    odd_numbers,
    even_numbers,
    alphabets: alphabetsTokensUpper,
    special_characters,
    sum: sum.toString(),
    concat_string,
  };
}

// ---- POST route ----
app.post("/bfhl", (req, res) => {
  try {
    const { data } = req.body || {};
    if (!Array.isArray(data)) {
      return res.status(400).json({ is_success: false, message: "Invalid payload: 'data' array required" });
    }
    return res.status(200).json(processData(data));
  } catch (err) {
    return res.status(500).json({ is_success: false, message: "Server error", error: err.message });
  }
});

// ---- GET route ----
app.get("/bfhl", (req, res) => {
  return res.status(200).json({ operation_code: 1 });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
