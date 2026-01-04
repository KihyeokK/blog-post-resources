require("dotenv").config()
const express = require("express")
const axios = require("axios")
const cookieParser = require("cookie-parser")

const app = express()
app.use(cookieParser())

const PORT = 3000

app.get("/login", (req, res) => {
  const redirectUri = "http://localhost:3000/callback"

  const githubAuthUrl =
    "https://github.com/login/oauth/authorize" +
    `?client_id=${process.env.GITHUB_CLIENT_ID}` +
    `&redirect_uri=${redirectUri}` +
    `&scope=read:user`

  res.redirect(githubAuthUrl)
})

app.get("/callback", async (req, res) => {
  const code = req.query.code

  if (!code) {
    return res.status(400).send("No code provided")
  }

  try {
    // Exchange code for access token
    const tokenResponse = await axios.post(
      "https://github.com/login/oauth/access_token",
      {
        client_id: process.env.GITHUB_CLIENT_ID,
        client_secret: process.env.GITHUB_CLIENT_SECRET,
        code: code,
      },
      {
        headers: {
          Accept: "application/json",
        },
      }
    )

    const accessToken = tokenResponse.data.access_token

    // Fetch user info
    const userResponse = await axios.get(
      "https://api.github.com/user",
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      }
    )

    res.json({
      message: "Login successful",
      user: userResponse.data,
    })
  } catch (err) {
    console.error(err)
    res.status(500).send("OAuth failed")
  }
})

app.get("/", (req, res) => {
  res.send(`
    <h1>OAuth Demo</h1>
    <a href="/login">Login with GitHub</a>
  `)
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
